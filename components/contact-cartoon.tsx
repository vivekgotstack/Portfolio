"use client";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { OpHead, ShirtMark } from "./op-art";
import "./contact-cartoon.css";

const paper = "var(--paper)";
const end = 15;

function ease(t: number, from: number, to: number) {
  const n = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return n * n * (3 - 2 * n);
}

// Face coordinates always follow OpHead, including during the close-up.
function Expression({ t }: { t: number }) {
  if (t < .74) return (
    <g>
      <path d="M304 148l22 13m7-3 15-8M314 164h.3m19 2h.3"/>
      <path fill="currentColor" d="M301 220q9-11 34-5l5 7-39-2Z"/>
      <path d="M297 224q16 4 43 2m-40 3q14 13 34 2"/>
    </g>
  );
  if (t < 2.15) return (
    <g>
      <path d="M305 141l23 10 19-9M325 153q-17-12-25 1-2 12 15 10l11-5q11 9 23 4-1-22-23-10Z"/>
      <path d="M312 155h.5m26 1h.5" strokeWidth="3.8"/>
      <path d="M296 211q5-15 17-16h20q13 0 18 14m-51-4q21 13 47 0m-45 10q21 23 43 0m-52-16-3 9m64 0v4"/>
      <path fill="currentColor" d="M306 196l31-1q-13 14-31 1Z"/>
    </g>
  );
  if (t < 3.02) return (
    <g>
      <path d="M298 139l21 4-18 3m12-3-8 9m25-9q7-11 20-4l-2 4-19 2m5 0 10 12M293 167l-19 42m86-45 11 21"/>
      <path d="M278 197q46-22 85-13 12 4 8 27-7 20-75 18-26-1-18-32Z"/>
      <path fill="currentColor" d="M279 198q39-24 86-12l4 8q-28-2-51 6-19 7-39-2Z"/>
    </g>
  );
  const tight = Math.floor(t * 9) % 3 !== 0;
  return (
    <g strokeWidth="3.6">
      <path d="M298 119q12 2 19 20 6-23 20-20M279 134l34 7-27-1m30 1q-13-13-24-5m33 4q12-16 29-6l-25 8m24-8 9 5"/>
      <path d="M279 151q2 19-20 27l9-3 8 9 8-28m79-9q17 12 4 47m13-45q10 9 1 30m-113 9-7 9M307 212q3 15-5 16m16-18q-4 11 3 14m-11 8 7-3 7 3"/>
      {tight ? <path d="M287 193q12-23 29-23 25 1 40 16m-60-8q13-27 38-8m-30 3 7 8 8-9 9 11m6-6 3 5"/>
        : <path d="M290 198q23-25 66-11m-57-1q23-27 40-3m-21 2v7m11-8 6 7"/>}
    </g>
  );
}

function Windup({ t }: { t: number }) {
  const push = ease(t, .58, .82);
  const squeeze = ease(t, 2, 2.19);
  const shake = Math.sin(t * 22) * ease(t, 2.82, 3.18);
  const neck = 272 + 11 * push + 13 * squeeze;
  const reach = 118 * push + 57 * squeeze + 39 * shake;
  return (
    <g>
      <path d="M224 219Q179 286 207 410M349 219Q385 284 371 409"/>
      <g transform="translate(-177 -134) scale(1.47)"><ShirtMark /></g>
      <path d={`M199 279Q130 ${328 - reach} 73 ${481 - reach}Q24 ${554 - reach} 6 432`} />
      <path d={`M373 303Q394 ${339 - shake * 27} 302 423`}/>
      <g transform={`translate(${290 + 6 * shake} ${neck + 4 * shake}) rotate(${3 * shake}) scale(${1.34 + .58 * push + .17 * squeeze} ${1.34 + .4 * push + .19 * squeeze}) translate(-320 -247)`} strokeWidth="4">
        <OpHead />
        <Expression t={t}/>
      </g>
    </g>
  );
}

// The rim is (0, 0) in every shot. The handle and knuckles share the cup transform.
function Cup({ held }: { held: boolean }) {
  return (
    <g fill={paper} strokeWidth="5.6">
      <path d="M89 31Q137 21 129 58T87 88L88 75Q114 70 116 53T91 44Z"/>
      <path d="M0 0Q6 47 24 117L85 118L97 4Z"/>
      <path d="M0 0Q46-7 97 4Q76 23 0 0Z"/>
      <path d="M15 40l3 25q14-2 11-16-1-9-14-9Zm27 1-9 1 2 22 9-1m-10-10h7m14-11q-10 2-7 17 2 5 8 4m4 0 4-22 8 21m-11-9h8m8 10-1-23h10m-9 11h7" fill="none" strokeWidth="3.8"/>
      <path d="M28 75l48-3m-39 10 27-2" strokeWidth="2.7"/>
      {held && (
        <g>
          <path d="M124 41q-14-6-17 5-9 1-6 10-6 11 7 15 15 10 25-2 13-22-9-28Z"/>
          <path d="M106 47l10 4m-15 6 11 3m-6 10 6-1" strokeWidth="3.4"/>
        </g>
      )}
    </g>
  );
}

function Fountain({ t }: { t: number }) {
  const pan = ease(t, 8.05, 9.74);
  const burst = ease(t, 4.78, 5.04) * (1 - ease(t, 10.18, 10.94));
  const beat = Math.floor(t * 12) / 12;
  const arc = Math.sin(beat * 17);
  return (
    <g transform={`translate(0 ${-245 * pan})`}>
      <path d="M233 207Q157 297 100 425T45 665M361 168Q410 275 449 438T485 658M185 275L120 147l-15 6M419 329l47-165"/>
      <g transform="translate(-54 -63) scale(1.12)" strokeWidth="5">
        <ShirtMark/>
        <OpHead/>
        <path d="M277 188q24-75 75-47 21 14 22 54-49 26-97-7Zm9-6q32-21 84 0m-69-29q28-23 60 6m-48-39 19 1m-4-7-13 10"/>
      </g>
      {burst > 0 && (
        <g transform={`translate(269 472) scale(${burst})`} fill={paper}>
          <path transform={`rotate(${arc * 2})`} d="M-15 0Q-176-102-301-178Q-330-232-94-73Q-235-285-238-436Q-202-480-60-179Q-125-423-67-508Q-17-541 19-201Q68-401 190-409Q250-390 59-99Q254-331 303-286Q337-243 17 0Z"/>
          <path d="M-40-61l-75-126m150 83q50-98 23-22l-13 24m-102-132-3-35M-196-369l4 6m146-50 3 5m86 214 11-19" fill="none" strokeWidth="4"/>
          <path transform={`translate(0 ${arc * 17})`} d="M-97-381q-24-34 7-36l12 22Zm212-43q-23-45 9-37q11 8-9 37ZM-200-228q-26-24-2-23l7 19ZM160-236q8-49 27-35 17 16-27 35ZM-151-175q-25-54 14-43l30 42Z"/>
        </g>
      )}
      <g transform="translate(207 470) scale(1.23)"><Cup held={false}/></g>
    </g>
  );
}

function Drink({ t }: { t: number }) {
  const lift = ease(t, 11.94, 12.65) - ease(t, 13.7, 14.24);
  const gulp = ease(t, 12.69, 13.12) - ease(t, 13.26, 13.68);
  const surprise = t >= 14.38;
  const sip = lift > .92;
  const x = 325 - 68 * lift;
  const y = 240 - 54 * lift;
  const tilt = -68 * lift - 11 * gulp;
  const rad = tilt * Math.PI / 180;
  // Convert the grip centre into world coordinates so the wrist cannot lag the handle.
  const wristX = x + 121 * Math.cos(rad) - 56 * Math.sin(rad);
  const wristY = y + 121 * Math.sin(rad) + 56 * Math.cos(rad);
  return (
    <g>
      <path d="M170 199Q138 261 146 406M257 203Q299 258 299 406M154 269Q92 291 110 416"/>
      <path fill="currentColor" d="M204 270Q195 289 203 334Q214 346 216 328Q220 263 204 270Z"/>
      <path d={`M283 268Q459 ${438 - 191 * lift} ${wristX} ${wristY}`}/>
      <g transform="translate(-154 -59) scale(1.2)" strokeWidth="4.8">
        <OpHead />
        {surprise ? (
          <g>
            <path d="M299 163q-2-21 19-18 15 0 14 21-3 17-20 12-13-2-13-15Zm34 0q1-25 20-19 12 3 10 18-1 17-17 14-12 0-13-13Z" strokeWidth="3.6"/>
            <path d="M323 167h.2m32-3h.3M301 210l33 1m-20 7 11 1"/>
            <path d="M305 184l13 1m24-3 10-2m-52-46 14-6m26 3 14 1" strokeWidth="2.8"/>
          </g>
        ) : sip ? (
          <path d="M299 162q8 8 19-4m13 0q10 11 21-5M331 201q6-6 13 3l-9 6Z"/>
        ) : (
          <path d="M322 170h.4M347 167h.5M313 150l15 5m14-4 13-7M311 208Q329 216 346 207"/>
        )}
      </g>
      {gulp > 0 && <path d={`M277 247q${gulp * 34} 15 13 42`} fill={paper}/>}
      <g transform={`translate(${x} ${y}) rotate(${tilt})`}><Cup held /></g>
      {surprise && <text x="415" y="58" textAnchor="middle" stroke="none" fill="currentColor" transform="rotate(5 415 58)">DECAF?!</text>}
    </g>
  );
}

export function ContactCartoon() {
  const [time, setTime] = useState<number | null>(null);
  const playing = time !== null && time < end;

  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    let frame = 0;
    function tick(now: number) {
      const elapsed = Math.max(0, now - start) / 1000;
      setTime(Math.min(end, Math.floor(elapsed * 30) / 30));
      if (elapsed < end) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  function toggle() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTime(time === end ? null : end);
    } else {
      setTime(playing ? end : 0);
    }
  }

  const t = time ?? 0;
  return (
    <button type="button" className="contact-comic" onClick={toggle}
      aria-label={playing ? "Skip to the last frame" : time === null ? "Play the coffee sketch" : "Replay the decaf sketch"}>
      <svg viewBox="0 0 528 396" className="ink" strokeWidth="7" aria-hidden="true">
        {t < 4.65 ? <Windup t={t}/> : t < 11.5 ? <Fountain t={t}/> : <Drink t={t}/>}
      </svg>
      <span className="coffee-caption">
        {playing ? "skip to the punchline ↠" : time === null ? <><Play size={19}/>Watch me make coffee</> : <><RotateCcw size={18}/>What the actual fuck.</>}
      </span>
    </button>
  );
}
