"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Cookie, MessageCircle, MessageCircleOff, Moon, PawPrint, Power, Sun } from "lucide-react";
import { PetExit } from "./pet-exit";
import { PetArt, type PetId } from "./pet-art";

const pets = [
  { id: "mochi", name: "Mochi", detail: "Cat. Owns this desk." },
  { id: "byte", name: "Byte", detail: "Fox. Banned from GitHub." },
  { id: "pip", name: "Pip", detail: "Monkey. Has root access." },
] as const;

const dialogue = {
  top: [
    "I’ve got nine lives. He’s got a fucking spreadsheet with eight ticks.",
    "I played dead once. He checked the warranty.",
    "I nicked his banana. He took a bite out of the fucking tree.",
  ],
  about: [
    "I walked across his keyboard. He read it back to me. In cat.",
    "He knows Java. I know where the emergency exit is. We both studied hard.",
    "He gave me root access. I dug down six feet and hit another monkey.",
  ],
  experience: [
    "HR asked if I felt safe here. He answered for me.",
    "I asked for a reference. He handed me a drawing of a shallow grave.",
    "I’m the third Pip. The first two are listed under ‘previous experience’.",
  ],
  contact: [
    "Send him a brief. I’ve been on his lap for three days. I need a piss.",
    "Mention a budget. Last time someone said ‘exposure’ he opened the airlock.",
    "Please email. The last phone call ended with me in witness protection.",
  ],
  work: [
    "ChatSaver kept my deleted messages. I’m typing this with my fucking lawyer.",
    "The Morning Express printed tomorrow’s obituaries. I’m on page three.",
    "I reviewed his code. Now there’s a banana on my pillow with its head cut off.",
  ],
};

type Exit = { id: PetId; playing: boolean };
type Selection = PetId | null;
type Section = keyof typeof dialogue;

const shared: Record<Section, string[]> = {
  top: [
    "My sleep paralysis demon saw Vivek. Now it sleeps in my bed.",
    "He said ‘play dead’. I asked how long. He started digging.",
    "I heard A minor in the basement. It’s a piano. It’s playing itself. Fuck this.",
    "He clicked ‘accept all’. Something in the walls said ‘thank you’.",
    "Press that button. I’ll tell the police you were lovely.",
    "I’ve seen what he does to bugs. I’m never calling in sick.",
    "He whistled for me at three in the morning. From inside my fucking dream.",
  ],
  about: [
    "He told Git to forget me. Mum walked past me in the street.",
    "He said he was into bondage. Turns out he meant a two-year employment contract.",
    "He asked AWS for a refund. They sent him the fucking rainforest.",
    "He did a hard refresh. My baby teeth grew back.",
    "He taught the doorbell to recognise faces. It screams before he gets home.",
    "He can centre a div. I’m more worried about the chalk outline around it.",
    "His password has eight characters. I’ve met seven. They all want out.",
  ],
  experience: [
    "They said ‘we’re a family’. He asked to see the fucking will.",
    "The office got a panic room. The lock’s on the outside. Think about that.",
    "They asked where he saw himself in five years. He pointed at the boss’s chair. The boss stood up.",
    "He clocked out at six. The CCTV still shows him sitting there.",
    "He put ‘team building’ in the calendar. I saw a spare rib and a jar of eyes.",
    "He told the intern to shadow him. Look at the floor. There’s two now.",
    "He gave a week’s notice. The whole building evacuated in four minutes.",
  ],
  contact: [
    "He can do Monday. I checked with the priest.",
    "Please put the deadline in writing. He takes the first half very fucking seriously.",
    "He only needs a name and an email. He already knows which window is yours.",
    "He said ‘let’s jump on a call’. We’re on the roof. Please pick up.",
    "Don’t say ‘pick your brain’. He’s already laid out the little forks.",
    "His out-of-office replied to my thoughts. I hadn’t even opened Gmail.",
    "He likes a short brief. Last client sent a PDF. We’re still feeding it.",
  ],
  work: [
    "ChatSaver remembers everything. Including the bit the hypnotist took out.",
    "He built a news portal. I’ve been refreshing the missing pets page all fucking day.",
    "ModaStitch knows my measurements. I sleep with the door locked now.",
    "ReplyCraft turned ‘run for your fucking life’ into ‘please find the exit at your earliest convenience’.",
    "He said the site was live. I put my ear to the laptop. There’s a heartbeat.",
    "He brought a dead project back to life. It keeps asking for its mum.",
    "That shop offers same-day delivery. My parcel arrived yesterday. I ordered it just now.",
  ],
};

type Message = { pet: PetId; section: Section; text: string };
type Deck = { lines: string[]; last?: string };

// Consume a line only when a message is about to be shown. The deck stays
// intact across route changes, pet switches, wake-ups and re-renders.
function drawMessage(decks: Map<string, Deck>, pet: PetId, section: Section): Message {
  const key = pet + "/" + section;
  const deck: Deck = decks.get(key) ?? { lines: [] };
  if (!deck.lines.length) {
    const index = pets.findIndex((entry) => entry.id === pet);
    deck.lines = [dialogue[section][index], ...shared[section]];
    decks.set(key, deck);
  }
  let position = Math.floor(Math.random() * deck.lines.length);
  if (deck.lines[position] === deck.last) position = (position + 1) % deck.lines.length;
  const [text] = deck.lines.splice(position, 1);
  deck.last = text;
  return { pet, section, text };
}

type Companion = {
  selected: Selection;
  exit: Exit | null;
  choose: (id: Selection) => void;
  speak: () => void;
  sleeping: boolean;
  nap: () => void;
  eating: boolean;
  feed: () => void;
  quiet: boolean;
  mute: () => void;
  current: Section;
};
const PetContext = createContext<Companion | null>(null);

function useCompanion() {
  const pet = useContext(PetContext);
  if (!pet) throw new Error("Missing PetProvider");
  return pet;
}

export function useActiveSection() {
  return useCompanion().current;
}

export function useDeskPet() {
  const { selected, exit, speak } = useCompanion();
  return { selected, leaving: Boolean(exit?.playing), speak };
}

export function PetProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Selection>("mochi");
  const [exit, setExit] = useState<Exit | null>(null);
  const decks = useRef(new Map<string, Deck>());
  const [section, setSection] = useState<Section>("top");
  const [sleeping, setSleeping] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [eating, setEating] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);
  const [interaction, setInteraction] = useState(0);
  const previousInteraction = useRef(0);
  const path = usePathname();
  const current = path === "/work" ? "work" : section;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio-pet");
      setQuiet(localStorage.getItem("portfolio-quiet") === "true");
      const id = pets.find((pet) => pet.id === saved)?.id ?? "mochi";
      if (localStorage.getItem("portfolio-pet-enabled") === "false") {
        setSelected(null);
        setExit({ id, playing: false });
      } else setSelected(id);
    } catch { /* Storage can be unavailable in private windows. */ }
  }, []);

  useEffect(() => {
    if (!exit?.playing) return;
    const timer = setTimeout(() => setExit({ id: exit.id, playing: false }), 3200);
    return () => clearTimeout(timer);
  }, [exit]);

  useEffect(() => {
    if (path !== "/") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const visible = new Set<Element>();
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      visible.clear();
      const top = Math.round(window.innerHeight * .36);
      const bottom = Math.round(window.innerHeight * .32);
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target);
          else visible.delete(target);
        }
        const active = sections.filter((node) => visible.has(node)).at(-1);
        if (active) setSection(active.id as Section);
      }, { rootMargin: "-" + top + "px 0px -" + bottom + "px 0px" });
      sections.forEach((el) => observer.observe(el));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [path]);

  useEffect(() => {
    const requested = previousInteraction.current !== interaction;
    previousInteraction.current = interaction;
    if (sleeping || quiet || eating || !selected) {
      setMessage(null);
      return;
    }
    const show = () => setMessage(drawMessage(decks.current, selected, current));
    if (requested) {
      show();
      return;
    }
    setMessage(null);
    if (current === "top") return;
    const timer = window.setTimeout(show, 420);
    return () => clearTimeout(timer);
  }, [current, interaction, selected, sleeping, quiet, eating]);

  useEffect(() => {
    if (!message) return;
    // Inertial scrolling can outlast a section change or a tap on the pet.
    // Only a new section, dismissal or this message's own timer can clear it.
    const timer = window.setTimeout(() => setMessage(null), 7600);
    return () => window.clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    if (!eating) return;
    const timer = setTimeout(() => setEating(false), 1850);
    return () => clearTimeout(timer);
  }, [eating]);

  function mute() {
    setQuiet(!quiet);
    if (quiet) speak();
    try { localStorage.setItem("portfolio-quiet", String(!quiet)); } catch {}
  }

  function feed() {
    setSleeping(false);
    setEating(true);
  }

  function speak() {
    setSleeping(false);
    setEating(false);
    setInteraction((count) => count + 1);
  }

  function choose(id: Selection) {
    if (!id && !selected) return;
    setExit(!id && selected ? { id: selected, playing: !window.matchMedia("(prefers-reduced-motion: reduce)").matches } : null);
    setSelected(id);
    setSleeping(false);
    setEating(false);
    if (id) speak();
    try {
      localStorage.setItem("portfolio-pet-enabled", String(Boolean(id)));
      localStorage.setItem("portfolio-pet", id ?? selected ?? "mochi");
    } catch { /* Keep the selection for this visit. */ }
  }

  const line = message?.section === current && message.pet === selected ? message.text : null;
  return (
    <PetContext.Provider value={{ selected, exit, choose, speak, sleeping, nap: () => setSleeping(!sleeping), eating, feed, quiet, mute, current }}>
      {children}
      {(selected || exit?.playing) && current !== "top" && (
        <div className="pet-float">
          {line && (
            <button type="button" className="pet-bubble" onClick={() => setMessage(null)} title="Dismiss message">
              {line}
            </button>
          )}
          <PetButton />
        </div>
      )}
      {selected && current === "top" && line && (
        <button type="button" className="pet-bubble pet-toast" onClick={() => setMessage(null)} title="Dismiss message">
          {pets.find((pet) => pet.id === selected)?.name} — {line}
        </button>
      )}
    </PetContext.Provider>
  );
}

export function PetButton({ performing = false }: { performing?: boolean }) {
  const { selected, exit, speak, sleeping, eating } = useCompanion();
  const [tapped, setTapped] = useState<PetId | null>(null);
  if (tapped && (selected !== tapped || sleeping || eating || performing)) setTapped(null);
  useEffect(() => {
    if (!tapped) return;
    const timer = window.setTimeout(() => setTapped(null), 3600);
    return () => window.clearTimeout(timer);
  }, [tapped]);
  if (exit) return <PetExit id={exit.id} playing={exit.playing} />;
  if (!selected) return null;
  const active = !sleeping && !eating && (performing || tapped === selected);
  return (
    <button type="button" className={"pet-button" + (sleeping ? " sleeping" : "") + (eating ? " eating" : "")}
      data-routine={active ? selected : undefined}
      aria-label={(sleeping ? "Wake " : "Play with ") + pets.find((p) => p.id === selected)?.name}
      onClick={() => { if (!performing) setTapped(selected); speak(); }}>
      {sleeping && <i aria-hidden="true">z Z Z</i>}
      {eating && <><Cookie className="biscuit" aria-hidden="true" /><i aria-hidden="true">♥</i></>}
      <span key={performing ? "desk" : selected}>
        <PetArt id={selected} performing={active} />
      </span>
    </button>
  );
}

export function PetPower({ onToggle }: { onToggle: () => void }) {
  const { selected, exit, choose } = useCompanion();
  return (
    <button type="button" className="pet-power" onClick={() => {
      onToggle();
      choose(selected ? null : exit?.id ?? "mochi");
    }}>
      <Power aria-hidden="true" size={17} strokeWidth={2.5} />
      {selected ? "Pet off" : "Revive"}
    </button>
  );
}

export function PetPicker({ onOpen }: { onOpen: () => void }) {
  const { selected, choose, sleeping, nap, feed, quiet, mute } = useCompanion();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function pick(value: Selection) {
    choose(value);
    setOpen(false);
    trigger.current?.focus();
  }

  function act(action: () => void) {
    action();
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div ref={wrapper} className="picker">
      <button type="button" className="pick-trigger" ref={trigger} aria-expanded={open}
        onClick={() => { onOpen(); setOpen(!open); }}>
        <PawPrint size={20} strokeWidth={2.3} /> Pets <ChevronDown size={16} strokeWidth={2.6} />
      </button>
      {open && (
        <div className="pet-options">
          <strong>Pick your accomplice</strong>
          {pets.map((pet) => (
            <button type="button" key={pet.id} aria-pressed={selected === pet.id} onClick={() => pick(pet.id)}>
              <PetArt id={pet.id} />
              <span>{pet.name}<small>{pet.detail}</small></span>
              {selected === pet.id && <Check size={18} />}
            </button>
          ))}
          {selected && <div className="pet-actions">
            <button type="button" onClick={() => act(feed)}><Cookie size={19}/>Treat</button>
            <button type="button" onClick={() => act(nap)}>{sleeping ? <><Sun size={19}/>Wake</> : <><Moon size={19}/>Nap</>}</button>
            <button type="button" onClick={() => act(mute)}>{quiet ? <><MessageCircle size={19}/>Unmute</> : <><MessageCircleOff size={19}/>Mute</>}</button>
          </div>}
        </div>
      )}
    </div>
  );
}
