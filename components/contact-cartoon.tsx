"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import "./contact-cartoon.css";

function Developer() {
  return (
    <>
      <path fill="var(--paper)" d="M62 225Q39 202 59 156L76 133Q60 116 84 109L163 107Q190 109 180 135Q208 151 207 225Z" />
      <path d="M76 132L122 159L180 135M107 153L108 174M143 150L140 167M84 153Q51 216 126 210M82 197l-5 6" />
      <g className="shake-head">
        <path d="M118 29Q116 10 137 5M123 25Q132 15 150 18M115 24L103 12" />
        <path fill="var(--paper)" d="M126 25Q78 24 78 79Q79 127 132 127C170 127 188 108 183 68Q180 22 123 25Z" />
        <path d="M86 48l-7 17m25 49 4-6m5 10 4-7m6 8 3-5m31 2 4-6" strokeWidth="2" />
        <path className="shake-brows" d="M103 58l19-4m23-3 18 3" />
        <path className="shake-eyes" strokeWidth="6" d="M117 72v1M154 71v1" />
        <path className="shake-squint" d="M105 70q10 9 20-2m20 1q10 8 18-2" />
        <path className="shake-smile" d="M118 96l27 1 11-5" />
        <g className="shake-bite">
          <path fill="currentColor" d="M113 93q23 5 44-4-2 20-23 16-13 0-21-12Z" />
          <path fill="var(--paper)" strokeWidth="1.8" d="M127 94v7h15l2-9Z" />
          <path d="M129 108q8 4 14-1" strokeWidth="2"/>
        </g>
        <path className="shake-sip" d="M148 92q8 3 1 8l-8-4Z" fill="currentColor" />
      </g>
    </>
  );
}

function Shaker() {
  return (
    <g className="shake-arm">
      <path fill="var(--paper)" d="M120 178Q165 161 227 154L234 192Q166 203 131 209Q109 211 112 193" />
      <path d="M207 157l6 38m-15-34 6 34M136 183l-9 9" strokeWidth="2.5" />
      <path fill="var(--paper)" d="M220 137l10 64q23 5 47 0l9-66Z"/>
      <g className="shake-fruit">
        <path fill="currentColor" d="M227 156Q238 149 253 156Q271 161 280 153L275 198Q249 203 233 198Z" />
        <path stroke="white" d="M257 168l3-2m9 15v1m-19 10h2m3-12 1 1" strokeWidth="3"/>
      </g>
      <path className="shake-straw" pathLength="1" d="M248 138L239 120L199 122" strokeWidth="6"/>
      <path fill="var(--paper)" d="M217 139l-1-9 11-1 2-9 46-1 4 9 10 1 1 10Z" />
      <path d="M228 129l49-1m-40-7v5m27-6 1 6" strokeWidth="2" />
      <path fill="var(--paper)" d="M227 161Q239 148 247 153Q256 157 248 165Q261 170 249 177Q254 191 233 189L227 184Z" />
      <path d="M237 166l11-1m-9 12h10" strokeWidth="2.5"/>
    </g>
  );
}

export function ContactCartoon() {
  const [take, setTake] = useState(0);
  return (
    <button type="button" className="contact-comic" onClick={() => setTake((n) => n + 1)}
      aria-label={take ? "Replay the smoothie reveal" : "Play the censored cartoon"}>
      <span key={take} className={take ? "shake-roll" : ""}>
        <svg viewBox="0 0 352 242" className="ink" aria-hidden="true" strokeWidth="4">
          <Developer />
          <Shaker />
          <path className="shake-lines" d="M35 104L12 91M34 119l-24 4M312 78l14-19m-2 30 20-11" />
          <g className="shake-censor">
            <path fill="currentColor" d="M185 102L321 95L325 222L179 224Z" />
            <text textAnchor="middle" x="251" y="165" transform="rotate(-4 251 165)" fill="white" stroke="none">CENSORED</text>
          </g>
          <path d="M9 227Q130 224 344 228M34 236l279-1" />
          <g className="shake-label">
            <text x="226" y="43" fill="currentColor" stroke="none" transform="rotate(-6 226 43)">mango.</text>
            <path d="M297 44Q326 76 292 108l2-16m-2 16 16-4" strokeWidth="2.6" />
          </g>
          <text className="shake-slurp" x="261" y="112" fill="currentColor" stroke="none" transform="rotate(-8 261 112)">slurp!</text>
        </svg>
        <span className="shake-caption" aria-live="polite">
          {take ? <><RotateCcw size={17} />It’s a fucking smoothie.</> : <><Play size={17} />What’s he doing?</>}
        </span>
      </span>
    </button>
  );
}
