import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { changedRange, cutPlease, findCues, moveCut, type Cue, type Cut } from "@/lib/message-reactions";

export function useMessageReactions() {
  const field = useRef<HTMLTextAreaElement>(null);
  const previous = useRef("");
  const composing = useRef(false);
  const waiting = useRef<number | undefined>(undefined);
  const seen = useRef(new Set<Cue>());
  const nextAside = useRef(0);
  const justCut = useRef(false);
  const [cut, setCut] = useState<Cut | null>(null);
  const [queue, setQueue] = useState<Cue[]>([]);
  const reply = queue[0];

  useEffect(() => () => window.clearTimeout(waiting.current), []);
  useEffect(() => {
    if (!reply) return;
    const timer = window.setTimeout(() => setQueue(items => items.slice(1)), 4400);
    return () => window.clearTimeout(timer);
  }, [reply]);

  function reset() {
    window.clearTimeout(waiting.current);
    seen.current.clear();
    previous.current = "";
    justCut.current = false;
    nextAside.current = 0;
    setCut(null);
    setQueue([]);
  }

  function restore() {
    const el = field.current;
    if (!el || !cut) return;
    const { at, text } = cut;
    // The writer may have continued after an isolated "Please" disappeared.
    const space = /\w$/.test(text) && /\w/.test(el.value.charAt(at)) ? " " : "";
    const insert = text + space;
    const atCaret = el.selectionStart === at && el.selectionEnd === at;
    el.setRangeText(insert, at, at, "preserve");
    if (atCaret) el.setSelectionRange(at + insert.length, at + insert.length);
    el.focus({ preventScroll: true });
    previous.current = el.value;
    justCut.current = false;
    setCut(null);
    setQueue(items => items.filter(cue => cue !== "please"));
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Only intercept the undo immediately following our own programmatic edit.
    if (justCut.current && (event.ctrlKey || event.metaKey) && !event.shiftKey &&
      event.key.toLowerCase() === "z" && !composing.current) {
      event.preventDefault();
      restore();
    }
  }

  function inspect(el: HTMLTextAreaElement, inputType = "") {
    const value = el.value;
    if (value === previous.current) return;
    window.clearTimeout(waiting.current);
    if (!value) return reset();
    const edit = changedRange(previous.current, value);
    previous.current = value;
    justCut.current = false;
    if (cut) {
      const shifted = moveCut(cut, edit);
      const invalid = shifted && (/^\s*please\b/i.test(value.slice(shifted.at)) ||
        value.length + shifted.text.length > el.maxLength);
      setCut(invalid ? null : shifted);
    }
    if (/^(delete|history)/.test(inputType)) return;

    const hits = findCues(value, edit.start, edit.end, seen.current);
    const [first] = Object.keys(hits) as Cue[];
    if (!first) return;
    const caret = el.selectionStart;
    function react() {
      if (el.value !== value || composing.current || el.selectionStart !== caret ||
        el.selectionEnd !== caret || document.activeElement !== el) return;

      if (hits.please) {
        const removed = cutPlease(value, hits.please.at);
        el.setRangeText("", removed.at, removed.at + removed.text.length, "preserve");
        previous.current = el.value;
        justCut.current = true;
        setCut(removed);
        seen.current.add("please");
        setQueue(["please"]);
      }
      if (hits.thanks) {
        seen.current.add("thanks");
        setQueue(items => items[0] === "please" ? ["please", "thanks"] : ["thanks"]);
      }
      if (!hits.please && !hits.thanks) {
        // Keep the first couple of replies well apart. Politeness gets priority.
        if (Date.now() < nextAside.current || seen.current.size >= 2) return;
        seen.current.add(first);
        setQueue([first]);
      }
      nextAside.current = Date.now() + 9000;
    }

    // Wait for the end of a word so typing "pleased" or "bugfix" is uninterrupted.
    if (hits[first]?.end === value.length) {
      waiting.current = window.setTimeout(react, first === "please" ? 900 : 550);
    } else {
      react();
    }
  }

  return {
    reply, reset, undo: cut ? restore : null,
    messageProps: {
      ref: field,
      onKeyDown,
      onBlur: () => window.clearTimeout(waiting.current),
      onCompositionStart: () => {
        composing.current = true;
        window.clearTimeout(waiting.current);
      },
      onCompositionEnd: () => {
        composing.current = false;
        if (field.current) inspect(field.current);
      },
      onChange: (event: ChangeEvent<HTMLTextAreaElement>) => {
        if (!composing.current) inspect(event.currentTarget, (event.nativeEvent as InputEvent).inputType);
      },
    },
  };
}
