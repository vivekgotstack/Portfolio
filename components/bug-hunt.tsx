"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Baby, Dog } from "./bug-sketches";
import "./bug-hunt.css";

const duration = 15;
const holes = [0, 1, 2, 3, 4, 5] as const;

function Specs() {
  return (
    <path d="M25 59Q37 62 45 59M49 78C36 62 57 46 67 51C81 55 73 83 57 78M75 60L85 59C89 45 107 48 109 61Q114 80 94 76Q84 74 85 59Z" />
  );
}

function GrannyHead() {
  return (
    <g fill="var(--paper)" strokeWidth="5.8">
      <path d="M25 56L26 91Q27 110 45 126C59 139 88 141 102 130Q117 117 107 74L104 40L60 24Z" />
      <path d="M17 86Q1 80 2 65C-1 20 32 13 60 9Q96-6 112 20C125 30 108 43 126 46Q127 57 111 58L104 48L77 47L65 40Q53 62 25 59" />
      <path d="M65 35L63 42M66 40Q85 42 102 39M97 77Q109 98 80 89" fill="none"/>
      <g fill="none"><Specs /></g>
      <path d="M60 119Q89 121 96 108M71 117l7-9M82 119L94 128L102 124L98 112" />
    </g>
  );
}

function GrandmaBugs({ hit = false }: { hit?: boolean }) {
  return (
    <svg className={hit ? "ink granny bonked" : "ink granny"} viewBox="0 0 190 208" aria-hidden="true" strokeWidth="5">
      <g className="bug-stance">
        <path d="M58 165L54 190L64 193M87 171L86 193L96 192" strokeWidth="6"/>
        <path className="granny-elbow" d="M56 135Q37 137 33 175" />
        <path fill="var(--paper)" d="M63 121Q42 135 45 164L55 166Q68 174 91 173Q104 173 110 135Z"/>
        <path d="M107 146Q119 173 142 158" strokeWidth="5.8" />
        <path d="M136 165Q133 153 149 156Q163 154 162 169L158 193M153 193L162 193" strokeWidth="5.5"/>
        <path fill="var(--paper)" d="M140 157Q139 150 149 150Q158 150 155 160Q148 169 140 161Z" />
        <path d="M148 152l-1 5" strokeWidth="2.6"/>
        <g transform="translate(29 4) rotate(6 51 127)">
          <g className="granny-nod"><GrannyHead /></g>
        </g>
      </g>
      {hit && (
        <g className="bug-down">
          <path d="M132 160L176 166L182 157M137 179L167 191L175 184"/>
          <path d="M101 146Q115 128 129 129M125 135Q115 125 132 120L175 111M174 106L177 115"/>
          <path fill="var(--paper)" d="M84 142Q109 131 142 144L143 176L137 189Q111 192 91 178Z" />
          <path d="M109 171Q111 196 91 199"/>
          <g transform="translate(2 190) scale(.76) rotate(-90)"><GrannyHead /></g>
        </g>
      )}
    </svg>
  );
}

const cast = [
  { name: "Grandma", Art: GrandmaBugs, line: "“Well, there goes your fucking inheritance.”" },
  { name: "Dog", Art: Dog, line: "He’s playing dead. He expects a biscuit and a written apology." },
  { name: "Baby", Art: Baby, line: "First word? “Lawyer.”" },
] as const;

export function BugHunt() {
  const modal = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<"closed" | "ready" | "playing" | "done">("closed");
  const [target, setTarget] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [left, setLeft] = useState(duration);
  const deadline = useRef(0);
  const targetActor = cast[score % cast.length];
  const previousActor = cast[Math.max(score - 1, 0) % cast.length];

  function open() {
    try { setBest(Number(localStorage.getItem("bug-hunt-best")) || 0); } catch {}
    setStage("ready");
    modal.current?.showModal();
  }

  function play() {
    setScore(0);
    setLast(null);
    setTarget(Math.floor(Math.random() * holes.length));
    setLeft(duration);
    deadline.current = performance.now() + duration * 1000;
    setStage("playing");
  }

  useEffect(() => {
    if (stage !== "playing") return;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline.current - performance.now()) / 1000));
      setLeft(seconds);
      if (seconds === 0) setStage("done");
    }, 100);
    return () => clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "done" || score <= best) return;
    setBest(score);
    try { localStorage.setItem("bug-hunt-best", String(score)); } catch {}
  }, [stage, score, best]);

  function hit(hole: number) {
    if (stage !== "playing" || performance.now() >= deadline.current || target !== hole) return;
    setScore((n) => n + 1);
    setLast(target);
    setTarget((hole + 1 + Math.floor(Math.random() * (holes.length - 1))) % holes.length);
  }

  return (
    <>
      <button type="button" className="bug-invite" onClick={open}>
        <svg className="ink" aria-hidden="true" viewBox="0 0 48 24" strokeWidth="3">
          <path d="M21 11Q19 1 9 4C-1 7 2 23 13 21Q24 19 21 11L27 10C26-2 44 0 45 9C47 20 28 24 27 10" />
        </svg> kill bugs
      </button>
      <dialog ref={modal} className="game" aria-labelledby="bug-title" onClose={() => setStage("closed")}
        onKeyDown={(event) => { if (!event.repeat && /^[1-6]$/.test(event.key)) hit(Number(event.key) - 1); }}
        onClick={(event) => { if (event.target === modal.current) modal.current.close(); }}>
        <div className="game-inner">
          <div className="game-header">
            <h2 id="bug-title">Squash bugs</h2>
            <button type="button" aria-label="Close game" onClick={() => modal.current?.close()}><X /></button>
          </div>
          {stage === "playing" ? (
            <>
              <div className="score"><span>{left}s</span><strong>{score} {score === 1 ? "bonk" : "bonks"}</strong><span>Best {best}</span></div>
              <div className="board">
                {holes.map((hole) => (
                  <button type="button" key={hole} onClick={() => hit(hole)}
                    aria-label={(hole === target ? "Bonk " + targetActor.name + " " : "Empty spot ") + (hole + 1)}>
                    <span>{hole + 1}</span>
                    {target === hole ? <targetActor.Art key="target" /> : last === hole ? <previousActor.Art key="hit" hit /> : null}
                  </button>
                ))}
              </div>
              <p>Tap the one still standing or press its number from 1 to 6.</p>
            </>
          ) : (
            <div className="game-start">
              {stage === "done" ? <previousActor.Art hit={score > 0} /> : (
                <div className="bug-lineup">{cast.map(({ Art, name }) => <Art key={name} />)}</div>
              )}
              {stage === "done" ?
                <p role="status">{score} {score === 1 ? "bonk" : "bonks"}. Best {best}.<br />{score === 0 ? "Grandma’s still faster than you. She’s eighty-fucking-six." : previousActor.line}</p> :
                <p>Grandma brought backup.<br />Tap the standing character or press its number. You’ve got 15 seconds.</p>}
              <button className="button solid" type="button" onClick={play}>{stage === "done" ? "Again" : "Start hunting"}</button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
