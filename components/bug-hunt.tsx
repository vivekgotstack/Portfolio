"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import "./bug-hunt.css";

const duration = 15;
const holes = [0, 1, 2, 3, 4, 5] as const;

function GrandmaBugs({ hit = false }: { hit?: boolean }) {
  return (
    <svg className={hit ? "ink granny bonked" : "ink granny"} viewBox="0 0 130 126" aria-hidden="true" strokeWidth="4">
      <g className="granny-bun" fill="var(--paper)">
        <path d="M73 33C54 11 90-7 105 14Q118 32 94 43Z" />
        <path d="M82 26Q71 13 91 12M90 23Q112 12 118 20M81 25L102 35" strokeWidth="2.5"/>
      </g>
      <path fill="var(--paper)" d="M20 66C5 38 31 17 62 21Q115 18 105 66Q121 61 119 76Q117 88 102 86Q96 114 64 116Q37 121 25 94Q11 91 17 77Z"/>
      <path d="M20 61Q38 59 56 35Q73 56 104 61M46 29Q29 32 25 47M74 30L93 43M100 90Q95 104 106 102Q115 99 105 89M50 77L44 88L55 87M71 90L76 97M30 91L28 94" strokeWidth="3"/>
      {hit ? (
        <>
          <path d="M29 63L41 69L29 74M74 63L63 69L77 73M14 34L5 22M13 47L3 43M112 48L126 40" />
          <path fill="currentColor" d="M44 102Q48 88 63 95Q74 105 59 109Q41 111 44 102Z" />
        </>
      ) : (
        <>
          <path className="blink" d="M35 69v2M68 68v2" strokeWidth="6" />
          <path d="M34 51L45 57M61 56L77 50M39 101Q50 93 68 98M55 98L53 103L62 103L61 98" strokeWidth="3"/>
        </>
      )}
      <path className="granny-specs" d="M53 69Q52 51 32 55C10 57 11 88 35 86Q52 85 53 69L58 68C54 47 94 45 93 67C93 89 57 91 58 68M94 67L110 64M16 68L10 67" />
    </svg>
  );
}

export function BugHunt() {
  const modal = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<"closed" | "ready" | "playing" | "done">("closed");
  const [target, setTarget] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [left, setLeft] = useState(duration);
  const deadline = useRef(0);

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
        <GrandmaBugs /> kill bugs
      </button>
      <dialog ref={modal} className="game" aria-labelledby="bug-title" onClose={() => setStage("closed")}
        onKeyDown={(event) => { if (!event.repeat && /^[1-6]$/.test(event.key)) hit(Number(event.key) - 1); }}
        onClick={(event) => { if (event.target === modal.current) modal.current.close(); }}>
        <div className="game-inner">
          <div className="game-header">
            <h2 id="bug-title">Grandma Bugs</h2>
            <button type="button" aria-label="Close game" onClick={() => modal.current?.close()}><X /></button>
          </div>
          {stage === "playing" ? (
            <>
              <div className="score"><span>{left}s</span><strong>{score} bonks</strong><span>Best {best}</span></div>
              <div className="board">
                {holes.map((hole) => (
                  <button type="button" key={hole} onClick={() => hit(hole)}
                    aria-label={(hole === target ? "Bonk Grandma Bugs " : "Empty spot ") + (hole + 1)}>
                    <span>{hole + 1}</span>
                    {target === hole ? <GrandmaBugs key="target" /> : last === hole ? <GrandmaBugs key="hit" hit /> : null}
                  </button>
                ))}
              </div>
              <p>Tap Grandma or press her number from 1 to 6.</p>
            </>
          ) : (
            <div className="game-start">
              <GrandmaBugs hit={stage === "done" && score > 0} />
              {stage === "done" ?
                <p role="status">{score} bonks. Best {best}.<br />{score === 0 ? "She’s still faster than you. She’s eighty-fucking-six." : "“Well, there goes your fucking inheritance.”"}</p> :
                <p>She found the family group chat.<br />You’ve got 15 seconds to stop her. Tap Grandma or press her number.</p>}
              <button className="button solid" type="button" onClick={play}>{stage === "done" ? "Again" : "Start hunting"}</button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
