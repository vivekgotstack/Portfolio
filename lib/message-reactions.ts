export const replies = {
  please: "We’re buds. Don’t embarrass me.",
  thanks: "Shit, now I’m blushing.",
  hi: "Hi! Get in here.",
  hello: "Hello? Who gave you this number?",
  hey: "Hey, look who showed up.",
  yo: "Yo. Drop the brief.",
  namaste: "Namaste! Chai piyoge?",
  howdy: "Howdy. This town needs a dev.",
  hola: "Hola. The rose is for you.",
  sup: "Sup? My AWS bill.",
  greetings: "Greetings. Take me to your repo.",
  morning: "Morning. Who let the sun in?",
  afternoon: "Afternoon. I just woke up.",
  evening: "Evening. Finally, office hours.",
  coffee: "You know my password.",
  bug: "That bastard followed me home.",
  hire: "Hang on. Let me put pants on.",
  deadline: "I know a guy at the morgue.",
  sorry: "You’re good. Blame Git.",
};

export type Cue = keyof typeof replies;
export type Cut = { at: number; text: string };

const phrases: Record<Cue, RegExp> = {
  please: /please/i,
  thanks: /thanks|thank[ \t]+you|thx/i,
  hi: /hi/i,
  hello: /hello/i,
  hey: /hey/i,
  yo: /yo/i,
  namaste: /namaste|namaskar|नमस्ते/i,
  howdy: /howdy/i,
  hola: /hola/i,
  sup: /sup|what['’]?s[ \t]+up/i,
  greetings: /greetings/i,
  morning: /morning/i,
  afternoon: /afternoon/i,
  evening: /evening/i,
  coffee: /coffee|chai/i,
  bug: /bugs?/i,
  hire: /hire|hiring|job/i,
  deadline: /deadline|urgent|asap/i,
  sorry: /sorry/i,
};

// Match complete words in prose, not the 'please' in pleased, an email or a URL.
const patterns = (Object.keys(phrases) as Cue[]).map(cue => ({
  cue,
  pattern: new RegExp("(?:^|\\s)(" + phrases[cue].source + ")([.,!?;:…]*)(?=$|\\s)", "gi"),
}));

// Autocomplete, pasted text and replacements can all change more than one character.
export function changedRange(before: string, after: string) {
  let start = 0;
  let oldEnd = before.length;
  let end = after.length;
  while (start < oldEnd && before[start] === after[start]) start++;
  while (oldEnd > start && end > start && before[oldEnd - 1] === after[end - 1]) {
    oldEnd--;
    end--;
  }
  return { start, oldEnd, end };
}

export function findCues(value: string, start: number, end: number, seen: Set<Cue>) {
  const hits: Partial<Record<Cue, { at: number; end: number }>> = {};
  if (start === end) return hits;
  for (const { cue, pattern } of patterns) {
    if (seen.has(cue)) continue;
    for (const match of value.matchAll(pattern)) {
      const right = match.index + match[0].length;
      const left = right - match[1].length - match[2].length;
      if (left < end && right >= start) {
        hits[cue] = { at: left, end: right };
        break;
      }
    }
  }
  return hits;
}

// Keep the original case and spacing for undo. Never join two lines.
export function cutPlease(value: string, at: number): Cut {
  let end = at + "please".length;
  const before = value.slice(0, at);
  const after = value.slice(end);
  if (/(?:^|\n)[ \t]*$/.test(before)) {
    end += after.match(/^[,!?…:;.]*[ \t]?/)![0].length;
  } else if (/^,[ \t]/.test(after)) {
    end += 2;
  } else if (/^[ \t]/.test(after)) {
    end++;
  } else if (before.endsWith(" ")) {
    at--;
  }
  return { at, text: value.slice(at, end) };
}

// Keep the insertion point anchored if the writer edits the draft before undoing.
export function moveCut(cut: Cut, edit: ReturnType<typeof changedRange>): Cut | null {
  const { start, oldEnd, end } = edit;
  if (start <= cut.at && oldEnd > cut.at) return null;
  return start < cut.at ? { ...cut, at: cut.at + end - oldEnd } : cut;
}
