"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import "./bug-hunt.css";

const duration = 15;
const holes = [0, 1, 2, 3, 4, 5] as const;

function Bug() {
  return (
    <svg className="ink" viewBox="0 0 130 122" aria-hidden="true" strokeWidth="4">
      <g className="bug-legs">
        <path d="M33 58L12 39L15 31M30 70L4 64L6 76M37 83L15 96L17 108M88 54L105 35L102 29M96 65L121 56L125 63M94 82L114 90L117 101" />
      </g>
      <path fill="currentColor" d="M42 47C-5 95 68 134 95 93Q116 60 77 43Z" />
      <path d="M63 51L66 106M41 74L48 79M81 73L85 68M44 88L51 94M83 83L78 91" stroke="var(--paper)" />
      <path d="M43 32Q42 7 28 9L31 15M66 30Q80 4 91 12L86 16" />
      <path fill="var(--paper)" d="M59 24Q34 24 34 45C30 73 83 71 85 45Q86 21 57 24Z" />
      <path d="M40 35L51 40M62 38L74 32M48 45v1M65 44v1M49 56l13-3" />
    </svg>
  );
}

function Splat() {
  return (
    <svg className="ink splat" viewBox="0 0 130 122" strokeWidth="4" aria-hidden="true">
      <path fill="currentColor" d="M11 55l27-4L25 31L50 42L56 10L66 38L93 18L83 41L113 33L95 57L126 68L92 70L110 93L77 82L72 112L58 87L34 102L42 75L7 85L30 63Z" />
      <path d="M46 51l11 11M46 62l12-12M71 50l12 11M72 62l10-13M52 71l25-1" stroke="white" />
      <path d="M19 11l8 9M7 29l7 4M117 98l4 9M123 21l-7 5" />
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
      <button type="button" className="laptop-control" onClick={open} aria-label="Play Bug Hunt" title="Play Bug Hunt" />
      <button type="button" className="bug-invite" onClick={open}>
        <Bug /> kill bugs
      </button>
      <dialog ref={modal} className="game" aria-labelledby="bug-title" onClose={() => setStage("closed")}
        onKeyDown={(event) => { if (!event.repeat && /^[1-6]$/.test(event.key)) hit(Number(event.key) - 1); }}
        onClick={(event) => { if (event.target === modal.current) modal.current.close(); }}>
        <div className="game-inner">
          <div className="game-header">
            <h2 id="bug-title">Bug hunt</h2>
            <button type="button" aria-label="Close game" onClick={() => modal.current?.close()}><X /></button>
          </div>
          {stage === "playing" ? (
            <>
              <div className="score"><span>{left}s</span><strong>{score} squashed</strong><span>Best {best}</span></div>
              <div className="board">
                {holes.map((hole) => (
                  <button type="button" key={hole} onClick={() => hit(hole)}
                    aria-label={(hole === target ? "Squash bug " : "Empty spot ") + (hole + 1)}>
                    <span>{hole + 1}</span>
                    {target === hole ? <Bug /> : last === hole ? <Splat /> : null}
                  </button>
                ))}
              </div>
              <p>Tap the bug or press its number from 1 to 6.</p>
            </>
          ) : (
            <div className="game-start">
              {stage === "done" ? <Splat /> : <Bug />}
              {stage === "done" ?
                <p role="status">{score} squashed. Best {best}.<br />{score === 0 ? "You’re legally their father now." : "Good. Now explain the fucking blood on the space bar."}</p> :
                <p>Every fix spawns another little bastard.<br />Tap the bug or press its number. You get 15 seconds.</p>}
              <button className="button solid" type="button" onClick={play}>{stage === "done" ? "Again" : "Start hunting"}</button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
