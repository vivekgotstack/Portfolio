"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import "./contact-cartoon.css";

export function ContactCartoon() {
  const [take, setTake] = useState(0);
  return (
    <button type="button" className="contact-comic" onClick={() => setTake((n) => n + 1)}
      aria-label={take ? "Replay the backend joke" : "Play the backend joke"}>
      <svg key={take} viewBox="0 0 346 164" className={take ? "ink rolling" : "ink"} aria-hidden="true" strokeWidth="3.5">
        <g className="comic-label">
          <text x="16" y="49" transform="rotate(-9 16 49)">me</text>
          <text x="275" y="30" transform="rotate(6 275 30)">you</text>
          <path strokeWidth="2" d="M45 44Q53 54 73 48l-8-4m8 4-6 7M276 37q-1 14-20 17l5-8m-5 8 9 2" />
        </g>
        <g className="coder-doodle">
          <path fill="var(--paper)" d="M94 73Q82 95 85 133L144 132Q148 88 129 72L114 83Z" />
          <path d="M98 77l16 19 13-17m-16 16-3 19 7 6 4-7-4-18m-27 0q-18 11-15 30m67-32 28 19" />
          <path fill="var(--paper)" d="M115 25Q80 25 82 55Q84 85 118 84Q146 84 145 52Q145 22 113 25Z" />
          <path d="M111 25q-6-15 8-18m-4 17q2-8 14-8M111 70l14 1 9-6" />
          <path className="blink" strokeWidth="5" d="M111 54v1m18-2v1" />
        </g>
        <g className="visitor-doodle">
          <path fill="var(--paper)" d="M133 128Q147 90 196 85L222 93L201 134Z" />
          <path d="M194 99l18 30 31-1m-86-20 12 19" />
          <path fill="var(--paper)" d="M213 43Q184 43 183 73Q183 101 215 103Q246 104 246 74Q247 41 212 43Z"/>
          <path d="M193 46q12-14 25-4l10-7-2 8 10-1m-18 48 15-4" />
          <path className="blink" strokeWidth="5" d="M215 74v1m19-4v1" />
        </g>
        <g className="comic-desk">
          <path fill="var(--paper)" d="M31 130L316 128L318 138L32 140Z"/>
          <path d="M46 141l1 18m10-18 1 13m230-15v19m11-19v15"/>
          <path fill="var(--paper)" d="M218 124h24l12-35 50 3-12 36-73 1Z"/>
          <path d="M267 104l-4 8 6 2m6-11 6 6-6 6" strokeWidth="2.4" />
          <g className="comic-cup">
            <path fill="var(--paper)" d="M41 103l4 25 21 1 3-27Z" />
            <path d="M42 109q-18-2 1 13m6-29q-6-8 1-13m10 13q-4-4 0-10" strokeWidth="2.5"/>
          </g>
        </g>
        {take > 0 && (
          <>
            <g className="comic-bar">
              <path fill="currentColor" d="M72 93l148-6 2 45-152 4Z" />
              <text x="147" y="120" textAnchor="middle" stroke="none" fill="white" transform="rotate(-2 147 120)">CENSORED</text>
            </g>
            <path className="comic-hearts" d="M162 53C131 33 161 23 163 37C174 22 185 40 162 53ZM182 28C166 4 185 4 186 15C198 9 199 25 182 28Z" />
          </>
        )}
      </svg>
      <span aria-live="polite">
        {take ? <><RotateCcw size={17} />I meant the fucking API.</> : <><Play size={17} />Show me your backend</>}
      </span>
    </button>
  );
}
