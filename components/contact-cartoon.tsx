"use client";
import { sourceMark } from "@/lib/portfolio";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { OpHead, ShirtMark } from "./op-art";
import "./contact-cartoon.css";

const paper = "var(--paper)";
const end = 12.8;
type Point = { x: number; y: number };

function ease(t: number, from: number, to: number) {
  const n = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return n * n * (3 - 2 * n);
}

function offset(origin: Point, degrees: number, dx: number, dy: number) {
  const angle = degrees * Math.PI / 180;
  return {
    x: origin.x + dx * Math.cos(angle) - dy * Math.sin(angle),
    y: origin.y + dx * Math.sin(angle) + dy * Math.cos(angle),
  };
}

// Both arms bend toward the ground. Shortening the projected upper arm lets
// the elbow come toward the viewer as the hand moves in front of the shirt.
function Arm({ from, to }: { from: Point; to: Point }) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.hypot(dx, dy) || 1;
  const bend = Math.min(26 + distance * .25, Math.sqrt(Math.max(0, 78 ** 2 - distance ** 2 / 4)));
  const x = (from.x + to.x) / 2 - dy / distance * bend;
  const y = (from.y + to.y) / 2 + dx / distance * bend;
  const line = `M${from.x} ${from.y}
    L${x + .21 * (from.x - x)} ${y + .21 * (from.y - y)}
    Q${x} ${y} ${x + .22 * (to.x - x)} ${y + .22 * (to.y - y)}
    L${to.x} ${to.y}`;
  return <path d={line} strokeWidth="6.1"/>;
}

function Face({ t, effort, sip, gulp }: { t: number; effort: number; sip: boolean; gulp: number }) {
  if (t >= 12) return (
    <g>
      <path d="M277 161C274 120 331 124 329 161C331 199 278 193 277 161ZM330 158C327 124 379 122 379 156C381 195 332 194 330 158Z" strokeWidth="4.2"/>
      <path d="M305 162v1m47-3v1" strokeWidth="7"/>
      <path d="M283 126l17-5m51 0 17 7m-85 62 18 4m44-2 16-4m-51 35 22-1" strokeWidth="3"/>
      <path d="M300 213l44-2"/>
    </g>
  );
  if (sip) return (
    <g>
      <path d="M305 163q11 12 24-2m16-3q12 12 23-4M318 199q19 15 43 10q12-2 16-9l6 2"/>
      <path d="M307 147l15-4m25-2 12 2m-60 39 5-6m2 10 5-7m3 8 4-5" strokeWidth="3.4"/>
      <path d={`M356 211q${9 + 16 * gulp} 4 13 13`} strokeWidth="3.4"/>
    </g>
  );
  if (t >= 10.58) return (
    <g>
      <path d="M317 169v2m35-4v2M328 207q16 8 31-2m-22 13 15-1"/>
      <path d="M302 155l22 4m16 1 21-7" strokeWidth="4"/>
    </g>
  );
  if (t >= 4.16 && t < 5.95) return (
    <g>
      <path d="M282 151l24 12-22 8m64-23-18 13 26 5M302 141l10 9m11 0 9-14"/>
      <path fill="currentColor" d="M286 204Q297 179 322 181C353 177 362 198 362 223Q324 233 284 220Z"/>
      <path fill={paper} strokeWidth="3" d="M291 218q19-26 34-12q18-10 31 14-32 6-65-2Z"/>
      <path d="M280 184l-8 19m91-25 9 11" strokeWidth="3"/>
    </g>
  );
  if (t >= 1.92 && t < 4.16) return (
    <g>
      <path d="M286 142l28 17-26 5m74-23-24 18 23 6M299 135l16 12m22 0 11-18"/>
      <path fill={paper} d={`M286 209Q319 ${171 - 9 * effort} 358 199L362 219Q317 ${208 - 4 * effort} 285 225Z`}/>
      <path d="M289 214q30-19 71-6m-57-11 4 21m11-26 1 23m14-24-2 25m15-20-2 20M278 184l12-9m68 2 11 7m-52-55 6 9 6-12m-25 105 18-2" strokeWidth="3"/>
      <path d="M267 157q-13 21-2 21t2-21Z" strokeWidth="3.4"/>
    </g>
  );
  return (
    <g>
      <path className="blink" d="M320 168v1m30-2v1" strokeWidth="7"/>
      {t < 1.92 ? <>
        <path d="M300 149l24 8m19 0 21-13M302 212q20-8 46-3l-2 5"/>
        <path d="M324 218l14 2" strokeWidth="3"/>
      </> : <>
        <path d="M302 150l18-3m21 1 18 5M311 207q26 15 53-8"/>
        <path d="M357 198l8-1 3 7" strokeWidth="3"/>
      </>}
    </g>
  );
}

// The left lip is the cup's local origin. The fingers and handle are drawn
// together, so neither can drift while the cup pivots through the two sips.
function Mug({ t, tilt }: { t: number; tilt: number }) {
  const empty = ease(t, 8.65, 10.44);
  return (
    <g strokeWidth="4.6" fill={paper}>
      <path d="M59 14C99 1 96 56 59 51L58 41C81 43 83 18 59 24Z"/>
      <path d="M0 0Q0 48 7 58Q32 65 59 58Q64 42 65 1Z"/>
      <path d="M0 0Q28-8 65 1Q45 11 0 0Z"/>
      <path fill="currentColor" strokeWidth="1.4" opacity={1 - empty} d="M3 1q27-4 58 1Q38 9 3 1Z"/>
      <path strokeWidth="2.7" d="M10 48l4 6m0-8 6 9m25-1 7-2"/>
      <path fill="currentColor" strokeWidth="2.4" d="M23 38Q9 27 21 18C31 9 50 16 46 31Q46 36 39 38L38 44L25 44Z"/>
      <path stroke={paper} d="M25 26l1 3m12-4-1 3M30 43v-4m5 3v-3" strokeWidth="3.5"/>
      <path fill="none" d="M76 32q10-8 15-3m-14 5q10-2 14 2" strokeWidth="4.2"/>
      {t > 5.2 && t < 8.2 && (
        <g transform={`rotate(${-tilt} 28 0)`} opacity={ease(t, 5.2, 5.65) - ease(t, 7.6, 8.2)} strokeWidth="3.3" fill="none">
          <path className="brew-steam" d="M20-7C0-32 42-34 23-58M39-9Q31-19 41-29T42-52"/>
        </g>
      )}
    </g>
  );
}

function Splash({ t }: { t: number }) {
  const size = ease(t, 4.1, 4.38) - ease(t, 4.85, 5.49);
  const wobble = Math.sin(Math.floor(t * 16) * 1.56);
  return (
    <g fill={paper} strokeWidth="4.8">
      <g transform={`scale(${size}) skewX(${wobble * 3})`}>
        <path d="M-16 0Q-32-59-80-90C-116-122-61-150-7-64Q-61-179-24-201Q6-217 12-93Q50-226 91-196C115-177 56-113 34-61Q123-151 142-120Q164-96 86-80Q49-70 21 0Z"/>
        <path strokeWidth="3" fill="none" d="M-6-14l-3-23m7-49-18-77m42 94q8-41 36-71m-8 76q20-22 60-36"/>
      </g>
      {[-123,-85,-42,-12,44,85,127,151].map((dx,i) => {
        const p = (t - 4.23 - (i % 3) * .1) / 1.36;
        if (p <= 0 || p >= 1) return null;
        const y = -(143 + (i * 37 % 74)) * 4 * p * (1 - p) + 95 * p;
        return <path key={dx} transform={`translate(${dx * Math.sqrt(p)} ${y}) rotate(${220 * p + 10 * i}) scale(${1 - ease(p, .8, 1)})`}
          d="M0-10Q12 7 2 10Q-9 12 0-10Z" strokeWidth="3.6"/>;
      })}
    </g>
  );
}

function Sketch({ t }: { t: number }) {
  const ramp = ease(t, .62, 2.4) - ease(t, 3.95, 4.16);
  const shake = ramp * Math.sin(11 * t + 2 * t * t);
  const recoil = ease(t, 4, 4.32) - ease(t, 4.8, 5.95);
  const reveal = ease(t, 4.32, 5.75);
  const lift = ease(t, 7.05, 8.46) - ease(t, 10.58, 11.56);
  const tip = ease(t, 8.46, 9.17) - ease(t, 10.17, 10.58);
  const gulp = ease(t, 8.94, 9.23) - ease(t, 9.23, 9.55)
    + ease(t, 9.62, 9.9) - ease(t, 9.9, 10.25);
  const shock = ease(t, 11.91, 12.07) - ease(t, 12.12, 12.47);
  const sip = t >= 8.35 && t < 10.58;
  const crouch = 8 * ramp + 5 * shake - 6 * recoil - 4 * shock;
  const lean = 4 * shake - 22 * recoil + 9 * lift - 12 * tip - 10 * shock;
  const neck = { x: 175 + lean, y: 199 + crouch + 5 * lift - 4 * gulp };
  const nod = 5 + 5 * shake - 25 * recoil + 4 * lift - 23 * tip - 3 * gulp - 8 * shock;
  const headScale = .91;
  const lips = offset(neck, nod, (383 - 320) * headScale, (202 - 237) * headScale);
  // Reach in an arc with the cup upright. Only tip it after the rim arrives.
  const arc = 4 * lift * (1 - lift);
  const rim = {
    x: (174 + 72 * reveal + 9 * shake + 10 * shock) * (1 - lift) + lips.x * lift + 17 * arc,
    y: (247 - 33 * reveal + 18 * shake - 7 * shock) * (1 - lift) + lips.y * lift - 13 * arc,
  };
  const tilt = shake * 7 - 4 * lift - 37 * tip - 7 * gulp + 7 * shock;
  const grip = offset(rim, tilt, 76, 32);
  const support = offset(rim, tilt, 10, 48);
  const offHand = {
    x: support.x * (1 - reveal) + (120 + lean) * reveal,
    y: support.y * (1 - reveal) + (279 + crouch) * reveal,
  };
  const spout = offset(rim, tilt, 32, 1);
  return (
    <g>
      <path d="M54 363q83-4 166-1t124-2m-248 9 79 1m61-1 45-2" strokeWidth="3"/>
      <path d={`M143 ${293 + crouch}L${140 - crouch} 328L124 357M205 ${295 + crouch}L${213 + crouch} 323L224 356`} strokeWidth="7"/>
      <path fill={paper} d="M136 356Q132 342 112 348Q93 346 92 360Q105 365 137 360ZM213 359L216 346Q231 343 237 350Q257 345 258 361Q233 365 213 359Z"/>
      <path strokeWidth="3" d="M111 349l-1 6m8-7-1 6m121-4-2 5m-5-8-2 6"/>
      <path fill={paper} d={`M${neck.x - 29} ${neck.y - 20} Q${107 + lean} ${226 + crouch} 123 ${302 + crouch} Q170 ${315 + crouch} 227 ${301 + crouch} Q${234 + lean} ${219 + crouch} ${neck.x + 28} ${neck.y - 27}Z`}/>
      <g transform={`translate(${174 + lean * .55} ${222 + crouch}) scale(.87) translate(-313 -273)`}><ShirtMark/></g>
      <Arm from={{ x: 124 + lean, y: 225 + crouch }} to={offHand}/>
      <path transform={`translate(${offHand.x} ${offHand.y})`} d="M0 0l11-6M0 0l12 3" strokeWidth="4.6"/>
      <Arm from={{ x: 219 + lean, y: 228 + crouch }} to={grip}/>
      {gulp > 0 && <path fill={paper} d={`M${neck.x + 38} ${neck.y - 4}q${18 * gulp} 10 6 23`}/>}
      <g transform={`translate(${neck.x} ${neck.y}) rotate(${nod}) scale(${headScale}) translate(-320 -237)`}>
        <OpHead/>
        <Face t={t} sip={sip} effort={shake} gulp={gulp}/>
      </g>
      {t >= 4.1 && t < 5.86 && <g transform={`translate(${spout.x} ${spout.y})`}><Splash t={t}/></g>}
      <g transform={`translate(${rim.x} ${rim.y}) rotate(${tilt})`}><Mug t={t} tilt={tilt}/></g>
      {t < 4.58 && (
        <g transform={`translate(${202 + 3 * shake} ${277 + 7 * shake}) rotate(${-5 + shake * 2}) scale(${1 - ease(t, 4.17, 4.58)})`}>
          <path d="M-71-35L79-41L-95-18L94-26L-92 2L85-11L-103 17L98 5L-88 33L95 22L-61 38L65 30" strokeWidth="22"/>
          <path d="M-110-21l52-16m-39 79 105-11m62-69 39-2m-83 77 79-12M-79-41l24-4m-28 83 32 2m126-73 22-1" strokeWidth="3.4"/>
          <text x="0" y="12" fill={paper} stroke="none" textAnchor="middle">CENSORED</text>
        </g>
      )}
      {ramp > 0 && <path transform={`translate(0 ${9 * shake})`} opacity={ramp}
        d="M74 237q-14 27-6 50m-9-40-2 21m271-52q12 20 6 49m9-40 3 25" strokeWidth="4"/>}
      {gulp > 0 && <g transform={`translate(48 ${195 - 13 * gulp}) rotate(-10)`} opacity={gulp}>
        <text fill="currentColor" stroke="none" textAnchor="middle" fontSize="25">glk!</text>
      </g>}
      {t >= 12 && (
        <g transform={`translate(337 104) rotate(6) scale(${.86 + .14 * ease(t, 12, 12.14)})`}>
          <text fill="currentColor" stroke="none" textAnchor="middle">DECAF?!</text>
          <path d="M-53 12l107 2m-84 5 54 1m-90 7-14 9m22-6-7 15" strokeWidth="3.4"/>
        </g>
      )}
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
    let previous = -1;
    function tick(now: number) {
      const elapsed = Math.max(0, now - start) / 1000;
      const next = Math.floor(elapsed * 30) / 30;
      if (next !== previous || elapsed >= end) setTime(elapsed >= end ? end : next);
      previous = next;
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
      <svg data-source={sourceMark} viewBox="0 0 440 390" className="ink" strokeWidth="5" aria-hidden="true">
        <Sketch t={t}/>
      </svg>
      <span className="coffee-caption">
        {playing ? "skip to the punchline ↠" : time === null ? <><Play size={19}/>Watch me make coffee</> : <><RotateCcw size={18}/>What the actual fuck.</>}
      </span>
    </button>
  );
}
