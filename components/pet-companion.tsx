"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, PawPrint } from "lucide-react";
import { PetArt, type PetId } from "./pet-art";

const pets = [
  { id: "mochi", name: "Mochi", detail: "Cat. Owns this desk." },
  { id: "byte", name: "Byte", detail: "Fox. Banned from GitHub." },
  { id: "pip", name: "Pip", detail: "Monkey. Has root access." },
] as const;

const dialogue = {
  top: ["I’ve been sitting on his keyboard for six hours.", "Press the red button. I dare you.", "I wrote the code. He made the coffee."],
  about: ["His stack is Java, React and my hair.", "Java at work. Java in the mug.", "He calls it debugging. I call it picking fleas."],
  experience: ["I’m still waiting for my first paycheck.", "He deployed on a Friday once. Once.", "Where’s my internship certificate?"],
  contact: ["Ask about his rates. I need a bigger box.", "Go on. Send the damn email.", "I accept payment in bananas."],
  work: ["The Morning Express is out. Still no cat section.", "Four projects. Guess which one I broke.", "I saved every chat. Even the embarrassing ones."],
};

type Selection = PetId | null;
const PetContext = createContext<{ selected: Selection; choose: (id: Selection) => void; speak: () => void }>({
  selected: null, choose: () => {}, speak: () => {},
});

export function PetProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Selection>("mochi");
  const [section, setSection] = useState("top");
  const [talk, setTalk] = useState(false);
  const [interaction, setInteraction] = useState(0);
  const path = usePathname();
  const current = path === "/work" ? "work" : section;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio-pet");
      if (localStorage.getItem("portfolio-pet-enabled") === "false") setSelected(null);
      else setSelected(pets.find((pet) => pet.id === saved)?.id ?? "mochi");
    } catch { /* Storage can be unavailable in private windows. */ }
  }, []);

  useEffect(() => {
    if (path !== "/" || !selected) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setSection(entry.target.id);
      }
    }, { rootMargin: "-28% 0px -40% 0px" });
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path, selected]);

  useEffect(() => {
    if (!selected || (current === "top" && !interaction)) {
      setTalk(false);
      return;
    }
    const show = window.setTimeout(() => setTalk(true), 220);
    const hide = window.setTimeout(() => setTalk(false), 4100);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [current, interaction, selected]);

  function speak() {
    setInteraction((count) => count + 1);
  }

  function choose(id: Selection) {
    setSelected(id);
    if (id) speak();
    try {
      localStorage.setItem("portfolio-pet-enabled", String(Boolean(id)));
      if (id) localStorage.setItem("portfolio-pet", id);
    } catch { /* Keep the selection for this visit. */ }
  }

  const index = pets.findIndex((pet) => pet.id === selected);
  return (
    <PetContext.Provider value={{ selected, choose, speak }}>
      {children}
      {selected && current !== "top" && (
        <div className="pet-float">
          {talk && (
            <button type="button" className="pet-bubble" onClick={() => setTalk(false)} title="Dismiss message">
              {dialogue[current as keyof typeof dialogue]?.[index]}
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
  const { selected, speak } = useContext(PetContext);
  const [jump, setJump] = useState(false);
  if (!selected) return null;
  return (
    <button type="button" className="pet-button" aria-label={"Play with " + pets.find((p) => p.id === selected)?.name}
      onClick={() => { setJump(true); speak(); }}>
      <span className={jump ? "jump" : ""} onAnimationEnd={(e) => { if (e.animationName === "jump") setJump(false); }}>
        <PetArt id={selected} />
      </span>
    </button>
  );
}

export function PetPicker({ onOpen }: { onOpen: () => void }) {
  const { selected, choose } = useContext(PetContext);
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
          <button type="button" onClick={() => pick(null)} aria-pressed={!selected}>
            No pet {!selected && <Check size={18} />}
          </button>
        </div>
      )}
    </div>
  );
}
