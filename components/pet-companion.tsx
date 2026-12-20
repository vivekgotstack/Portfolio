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
  top: ["Press the button. His will leaves me the fucking house.", "Night shift gets coffee. Day shift gets a screaming clock. Both shifts can fuck off.", "Click the laptop. He signs his emails with his middle finger."],
  about: ["That’s his tech stack. I dragged a dead rat onto it. He listed it under Docker.", "Full stack means he gets fucked from both ends. It’s a technical term.", "He can model a database. I watched him spend six minutes pushing a pull door."],
  experience: ["Employment history. He put me down as a reference. I lick my own arse.", "He asked for a raise. They gave him root access and a fucking ulcer.", "They said ‘we’re a family.’ He asked who died and how much he gets."],
  contact: ["Put the budget in the email. Last bloke offered exposure. I’ve buried him in the garden.", "Send the brief. If it starts with ‘Tinder for landlords,’ I’m calling the fucking police.", "This goes straight to his inbox. I’ve marked his therapist as spam."],
  work: ["He built a whole news portal. I shit on the first edition. We both have jobs.", "ModaStitch sells clothes. The bastard who built it is naked from the waist down.", "ReplyCraft turns ‘go fuck yourself’ into ‘circling back.’ That’s the entire economy."],
};

const outtakes = {
  top: [
    ["He told me I get nine lives. Then I caught him counting the fucking clicks.", "He said ‘fetch.’ I brought him a fucking subpoena.", "Press that button. If he dies again, I’m doing the eulogy in PowerPoint."],
    ["He bought a standing desk. I’m the only bastard who stands.", "One more visit and the coroner gets a loyalty stamp.", "I tried to uninstall him. Apparently I need a fucking priest."],
  ],
  about: [
    ["Java, React and a chair that smells like a fucking war crime.", "He said he was into bondage. Turns out he meant a two-year employment contract.", "He’s self-taught. Which explains why he wants to punch his teacher."],
    ["He builds databases. I bury shit. Guess who actually remembers where.", "Look at that stack. One missed semicolon and we’re selling feet pics.", "He put ‘problem solver’ on his CV. Motherfucker creates his own inventory."],
  ],
  experience: [
    ["His first exit interview was a fucking exorcism.", "They offered a competitive salary. It lost to the rent.", "He got promoted. Same pay, but now he gets the shit in writing."],
    ["They wanted a team player. I mailed them a dead pigeon. We all contribute.", "On his first day they showed him the fire exit. He’s been hard ever since.", "They called him a rock star, then paid him in fucking exposure."],
  ],
  contact: [
    ["His inbox is open. His trousers better fucking be closed.", "Tell him the deadline. I’ll tell the next of kin.", "Email him a budget. ‘Equity’ is how the last bastard got a banana up his arse."],
    ["Want a free sample? Check the fucking litter tray.", "He’ll get back to you. The restraining order only covers in-person meetings.", "Send the brief. I’ll turn off reply-all before this prick ruins Christmas."],
  ],
  work: [
    ["Local man finishes website. Funeral at six. Read more on The Morning Express.", "ChatSaver remembers everything. My lawyer says that’s fucking unfortunate.", "ReplyCraft does polite emails. I do the ones that end up in court."],
    ["He made a clothes shop. I got a fucking collar.", "The Morning Express covers local disasters. His last deploy made the front page.", "Four projects and only one nervous breakdown. Cheap bastard bundled them."],
  ],
};

type Exit = { id: PetId; playing: boolean };
type Selection = PetId | null;
type Section = keyof typeof dialogue;

const shared: Record<Section, string[]> = {
  top: [
    "He told me to play dead. I pointed at his fucking social life.",
    "Click the laptop three times. That’s how he lost two jobs and a character reference.",
    "The button says don’t. So did his doctor. Look how well that went.",
    "His emergency contact is me. I can’t even open the fucking door.",
    "I asked for a scratching post. He bought a headstone with his name on it. That’ll do.",
  ],
  about: [
    "He donated his body to science. They sent it back with a fucking receipt.",
    "He keeps a photo of the sun by his desk. It’s how they stay in fucking touch.",
    "He built his own website because his mum refused to clap a fourth time.",
    "He talks to the rubber duck. Yesterday it asked me to fucking drown it.",
    "He’s got a six-pack. It’s in the fridge next to the salad that died in March.",
  ],
  experience: [
    "He took a sick day. They asked the corpse if it could still join the call.",
    "The boss said he’d be missed. Then the bastard posted the vacancy during the funeral.",
    "First job perk? Free coffee. Second perk? The fucking toilet was on the same floor.",
    "He trained his replacement. It was a spreadsheet called ‘cheaper bastard final.xlsx’.",
    "They gave him a standing ovation. They’d sold all the fucking chairs.",
  ],
  contact: [
    "He’ll work for exposure. The last client is still exposed in a field somewhere.",
    "Please include a deadline. I like to book the fucking hearse early.",
    "Ask for his hourly rate. He’ll say a number, then mute himself and scream.",
    "Send a brief. Last guy sent a dick pic. Still the smallest project we’ve seen.",
    "His out-of-office says ‘back Monday.’ The priest was less optimistic.",
  ],
  work: [
    "The Morning Express has local news. Mum checks it before she calls to ask what I’ve done.",
    "ChatSaver keeps your old messages. Congratulations, you’ve built a case against yourself.",
    "ModaStitch sells shirts. He wore one to a funeral and got mistaken for the fucking body.",
    "ReplyCraft wrote his breakup email. She still gets ‘just following up’ every Friday.",
    "Four projects survived. The others are under the patio. Don’t fucking dig.",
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
    deck.lines = [dialogue[section][index], ...outtakes[section].map((set) => set[index]), ...shared[section]];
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
  const { selected, exit } = useCompanion();
  return { selected, leaving: Boolean(exit?.playing) };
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

export function PetButton() {
  const { selected, exit, speak, sleeping, eating } = useCompanion();
  const [jump, setJump] = useState(false);
  if (exit) return <PetExit id={exit.id} playing={exit.playing} />;
  if (!selected) return null;
  return (
    <button type="button" className={"pet-button" + (sleeping ? " sleeping" : "") + (eating ? " eating" : "")}
      aria-label={(sleeping ? "Wake " : "Play with ") + pets.find((p) => p.id === selected)?.name}
      onClick={() => { setJump(true); speak(); }}>
      {sleeping && <i aria-hidden="true">z Z Z</i>}
      {eating && <><Cookie className="biscuit" aria-hidden="true" /><i aria-hidden="true">♥</i></>}
      <span className={jump ? "jump" : ""} onAnimationEnd={(e) => { if (e.animationName === "jump") setJump(false); }}>
        <PetArt id={selected} />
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
