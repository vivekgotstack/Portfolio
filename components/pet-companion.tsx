"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Cookie, MessageCircle, MessageCircleOff, Moon, PawPrint, Sun } from "lucide-react";
import { PetArt, type PetId } from "./pet-art";

const pets = [
  { id: "mochi", name: "Mochi", detail: "Cat. Owns this desk." },
  { id: "byte", name: "Byte", detail: "Fox. Banned from GitHub." },
  { id: "pip", name: "Pip", detail: "Monkey. Has root access." },
] as const;

const dialogue = {
  top: ["Press the button. His will leaves me the fucking house.", "That idiot built the site. Click his coffee to void the warranty.", "Click the laptop. The little bastards in there are multiplying."],
  about: ["That’s his tech stack. I dragged a dead rat onto it. He listed it under Docker.", "Full stack means he gets fucked from both ends. It’s a technical term.", "He can model a database. I watched him spend six minutes pushing a pull door."],
  experience: ["Employment history. He put me down as a reference. I lick my own arse.", "He asked for a raise. They gave him root access and a fucking ulcer.", "They said ‘we’re a family.’ He asked who died and how much he gets."],
  contact: ["Put the budget in the email. Last bloke offered exposure. I’ve buried him in the garden.", "Send the brief. If it starts with ‘Tinder for landlords,’ I’m calling the fucking police.", "This goes straight to his inbox. I’ve marked his therapist as spam."],
  work: ["He built a whole news portal. I shit on the first edition. We both have jobs.", "ModaStitch sells clothes. The bastard who built it is naked from the waist down.", "ReplyCraft turns ‘go fuck yourself’ into ‘circling back.’ That’s the entire economy."],
};

type Selection = PetId | null;
type Section = keyof typeof dialogue;
type Companion = {
  selected: Selection;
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

export function PetProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Selection>("mochi");
  const [section, setSection] = useState<Section>("top");
  const [sleeping, setSleeping] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [eating, setEating] = useState(false);
  const [talk, setTalk] = useState(false);
  const [interaction, setInteraction] = useState(0);
  const path = usePathname();
  const current = path === "/work" ? "work" : section;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio-pet");
      setQuiet(localStorage.getItem("portfolio-quiet") === "true");
      if (localStorage.getItem("portfolio-pet-enabled") === "false") setSelected(null);
      else setSelected(pets.find((pet) => pet.id === saved)?.id ?? "mochi");
    } catch { /* Storage can be unavailable in private windows. */ }
  }, []);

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
    if (sleeping || quiet || eating || !selected || (current === "top" && !interaction)) {
      setTalk(false);
      return;
    }
    const show = window.setTimeout(() => setTalk(true), 220);
    const hide = window.setTimeout(() => setTalk(false), 7600);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [current, interaction, selected, sleeping, quiet, eating]);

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
    setInteraction((count) => count + 1);
  }

  function choose(id: Selection) {
    setSelected(id);
    setSleeping(false);
    setEating(false);
    if (id) speak();
    try {
      localStorage.setItem("portfolio-pet-enabled", String(Boolean(id)));
      if (id) localStorage.setItem("portfolio-pet", id);
    } catch { /* Keep the selection for this visit. */ }
  }

  const index = pets.findIndex((pet) => pet.id === selected);
  return (
    <PetContext.Provider value={{ selected, choose, speak, sleeping, nap: () => setSleeping(!sleeping), eating, feed, quiet, mute, current }}>
      {children}
      {selected && current !== "top" && (
        <div className="pet-float">
          {talk && (
            <button type="button" className="pet-bubble" onClick={() => setTalk(false)} title="Dismiss message">
              {dialogue[current][index]}
            </button>
          )}
          <PetButton />
        </div>
      )}
      {selected && current === "top" && talk && (
        <button type="button" className="pet-bubble pet-toast" onClick={() => setTalk(false)} title="Dismiss message">
          {pets[index].name} — {dialogue.top[index]}
        </button>
      )}
    </PetContext.Provider>
  );
}

export function PetButton() {
  const { selected, speak, sleeping, nap, eating } = useCompanion();
  const [jump, setJump] = useState(false);
  if (!selected) return null;
  return (
    <button type="button" className={"pet-button" + (sleeping ? " sleeping" : "") + (eating ? " eating" : "")}
      aria-label={(sleeping ? "Wake " : "Play with ") + pets.find((p) => p.id === selected)?.name}
      onClick={() => { if (sleeping) nap(); else { setJump(true); speak(); } }}>
      {sleeping && <i aria-hidden="true">z Z Z</i>}
      {eating && <><Cookie className="biscuit" aria-hidden="true" /><i aria-hidden="true">♥</i></>}
      <span className={jump ? "jump" : ""} onAnimationEnd={(e) => { if (e.animationName === "jump") setJump(false); }}>
        <PetArt id={selected} />
      </span>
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
          <button type="button" onClick={() => pick(null)} aria-pressed={!selected}>
            No pet {!selected && <Check size={18} />}
          </button>
        </div>
      )}
    </div>
  );
}
