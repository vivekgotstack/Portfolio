"use client";
import { sourceMark } from "@/lib/portfolio";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Baby, Dog, Pancake } from "./bug-sketches";
import "./bug-hunt.css";

const duration = 15;
const holes = [0, 1, 2, 3, 4, 5] as const;

function Specs() {
  return (
    <path d="M25 59Q37 62 45 59M49 78C36 62 57 46 67 51C81 55 73 83 57 78M75 60L85 59C89 45 107 48 109 61Q114 80 94 76Q84 74 85 59Z" />
  );
}

function GrannyHead({ hit = false }: { hit?: boolean }) {
  return (
    <g fill="var(--paper)" strokeWidth="5.8">
      <path d="M25 56L26 91Q27 110 45 126C59 139 88 141 102 130Q117 117 107 74L104 40L60 24Z" />
      <path d="M17 86Q1 80 2 65C-1 20 32 13 60 9Q96-6 112 20C125 30 108 43 126 46Q127 57 111 58L104 48L77 47L65 40Q53 62 25 59" />
      <path d="M65 35L63 42M66 40Q85 42 102 39M97 77Q109 98 80 89" fill="none"/>
      {hit ? (
        <path d="M48 58l17 13m0-16L50 73m38-18 16 14m-2-16L89 70M59 116q27-31 37 3l-14 9Z" />
      ) : (
        <>
          <g fill="none"><Specs /></g>
          <path d="M60 119Q89 121 96 108M71 117l7-9M82 119L94 128L102 124L98 112" />
        </>
      )}
    </g>
  );
}

function GrandmaBugs({ hit = false }: { hit?: boolean }) {
  return (
    <svg data-source={sourceMark} className={hit ? "ink granny bonked" : "ink granny"} viewBox="0 0 190 208" aria-hidden="true" strokeWidth="5">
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
        <Pancake>
          <path className="squash-cane" d="M35 191L158 163Q179 157 179 174" strokeWidth="6"/>
          <path fill="currentColor" d="M138 175Q161 143 166 163L161 177Q186 163 182 190L149 191Z"/>
          <path fill="var(--paper)" d="M54 189Q47 159 96 158L119 166L142 161L158 187L138 185L128 192L101 186L87 195Z"/>
          <path d="M131 173L148 177M112 175L128 182M142 128L161 107M154 139L180 130M21 127L9 113M24 142L6 137"/>
          <g transform="translate(9 123) rotate(-5 57 30) scale(.89 .5)">
            <GrannyHead hit />
          </g>
          <g className="granny-splat">
            <path d="M37 62L24 50M153 49L169 33M145 33L151 16M48 39L42 24" strokeWidth="3.5"/>
            <text x="97" y="60" textAnchor="middle" transform="rotate(-9 97 60)" stroke="none" fill="currentColor"
              fontFamily="var(--marker)" fontWeight="700" fontSize="40">SPLAT!</text>
          </g>
          <g className="granny-specs"><Specs /></g>
        </Pancake>
      )}
    </svg>
  );
}

const cast = [
  { name: "Grandma", Art: GrandmaBugs },
  { name: "Dog", Art: Dog },
  { name: "Baby", Art: Baby },
] as const;

type Print = { x: number; y: number; turn: number };

function Evidence({ onFade }: { onFade: () => void }) {
  const [prints, setPrints] = useState<Print[]>([]);

  useEffect(() => {
    let count = 0;
    function stamp(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      const mark = { x: event.clientX, y: event.clientY, turn: count ? 17 : -22 };
      setPrints((previous) => [...previous, mark]);
      if (++count === 2) window.removeEventListener("pointerdown", stamp, true);
    }
    window.addEventListener("pointerdown", stamp, true);
    const timer = window.setTimeout(onFade, 30000);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", stamp, true);
    };
  }, [onFade]);

  return createPortal(
    <div className="evidence" aria-live="polite">
      {prints.map(({x, y, turn}, index) => (
        <div className="fingerprint" key={index} style={{ left: x, top: y }}>
          <svg data-source={sourceMark} viewBox="0 0 68 86" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round"
            aria-hidden="true" style={{ transform: "rotate(" + turn + "deg)" }}>
            <path d="M9 38C7 5 44-4 56 19M58 23Q65 36 59 63M12 46q0 16-5 19M14 38C11 3 55 2 57 33M56 39q3 18-3 33M11 68q8-14 6-28C14 9 48 6 52 33M52 39Q53 65 46 77M15 72Q22 62 21 44M21 36C18 16 43 12 47 32Q50 55 40 80M19 75Q29 61 25 38C23 23 39 17 43 35Q46 57 35 80M24 77Q33 59 29 38C27 28 37 26 39 36M39 41Q41 61 30 80M34 36Q36 51 33 59" />
            <path d="M14 13l7-5m18-3 5 2M6 45l-2 8m57-4 3-9m0-11-1-3M32 69l-4 8" strokeWidth="1.8"/>
          </svg>
        </div>
      ))}
      {prints.length > 0 && (
        <div key={prints.length} className="witness">
          <svg data-source={sourceMark} viewBox="-4 0 138 150" className="ink" aria-hidden="true"><GrannyHead /></svg>
          <strong>Murderer!</strong>
        </div>
      )}
    </div>, document.body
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
  const [evidence, setEvidence] = useState(false);
  const clearPrints = useCallback(() => setEvidence(false), []);
  const deadline = useRef(0);
  const targetActor = cast[score % cast.length];
  const previousActor = cast[Math.max(score - 1, 0) % cast.length];

  function open() {
    setEvidence(false);
    setScore(0);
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
      {evidence && <Evidence onFade={clearPrints} />}
      <button type="button" className="bug-invite" onClick={open}>
        <svg data-source={sourceMark} className="ink" aria-hidden="true" viewBox="0 0 48 24" strokeWidth="3">
          <path d="M21 11Q19 1 9 4C-1 7 2 23 13 21Q24 19 21 11L27 10C26-2 44 0 45 9C47 20 28 24 27 10" />
        </svg> kill the bugs
      </button>
      <dialog ref={modal} className="game" aria-labelledby="bug-title" onClose={() => {
        setStage("closed");
        if (score > 0) setEvidence(true);
      }}
        onKeyDown={(event) => { if (!event.repeat && /^[1-6]$/.test(event.key)) hit(Number(event.key) - 1); }}
        onClick={(event) => { if (event.target === modal.current) modal.current.close(); }}>
        <div className="game-inner">
          <div className="game-header">
            <h2 id="bug-title">Kill the bugs</h2>
            <button type="button" aria-label="Close game" onClick={() => modal.current?.close()}><X /></button>
          </div>
          {stage === "playing" ? (
            <>
              <div className="score"><span>{left}s</span><strong>{score} killed</strong><span>Best {best}</span></div>
              <div className="board">
                {holes.map((hole) => (
                  <button type="button" key={hole} onClick={() => hit(hole)}
                    aria-label={(hole === target ? "Kill " + targetActor.name + " " : "Empty spot ") + (hole + 1)}>
                    <span>{hole + 1}</span>
                    {target === hole ? <targetActor.Art key="target" /> : last === hole ? <previousActor.Art key="hit" hit /> : null}
                  </button>
                ))}
              </div>
              <p>Kill the next one. Tap or press its number from 1 to 6.</p>
            </>
          ) : (
            <div className="game-start">
              {stage === "done" ? <previousActor.Art hit={score > 0} /> : (
                <div className="bug-lineup">{cast.map(({ Art, name }) => <Art key={name} />)}</div>
              )}
              {stage === "done" ?
                <p role="status">{score === 0 ? "No casualties. Grandma’s eighty-six and she still outran you." :
                  <>You killed {score} innocent {score === 1 ? "victim" : "victims"}, you murderer.</>}<br />Personal best {best}</p> :
                <p>Grandma brought backup.<br />Tap the standing character or press its number. You’ve got 15 seconds.</p>}
              <button className="button solid" type="button" onClick={play}>{stage === "done" ? "Again" : "Kill the bugs"}</button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
