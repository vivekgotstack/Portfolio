import { OpHead, ShirtMark } from "../op-art";
import type { ReactNode } from "react";

export const paper = "var(--paper)";
export const ink = "currentColor";
export type Point = [number, number];
export type Frame = { t: number };
export const mix = (a: number, b: number, f: number) => a + (b - a) * f;
export const progress = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
export function ease(t: number, a: number, b: number) {
  const p = progress(t, a, b);
  return p * p * (3 - 2 * p);
}
export const between = (t: number, a: number, b: number, fade = .25) =>
  ease(t, a, a + fade) - ease(t, b - fade, b);

export function track(t: number, ...keys: [number, number][]) {
  for (let i = 1; i < keys.length; i++) {
    const [a, from] = keys[i - 1], [b, to] = keys[i];
    if (t <= b) return mix(from, to, ease(t, a, b));
  }
  return keys[keys.length - 1][1];
}

export function move(a: Point, b: Point, f: number, arc = 0): Point {
  return [mix(a[0], b[0], f), mix(a[1], b[1], f) - 4 * f * (1 - f) * arc];
}

export function at([x, y]: Point, angle = 0, scale = 1) {
  return `translate(${x} ${y}) rotate(${angle}) scale(${scale})`;
}

export function rotate([x, y]: Point, degrees: number, dx: number, dy: number): Point {
  const a = degrees * Math.PI / 180;
  return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
}

export function Ground() {
  return <path d="M24 320Q115 317 182 320T456 318M55 327l44 1m22-1 57-1m152 2 83-2" strokeWidth="3"/>;
}

export function Letter({ seal = true }: { seal?: boolean }) {
  return (
    <g fill={paper} strokeWidth="4">
      <path d="M-51-31L49-33L52 30L-50 32Z"/>
      <path d="M-47 28l34-34m27 0 35 33M-50-30L-3 7Q1 9 5 5L49-32"/>
      {seal && <path fill={ink} d="M0 13C-22 0-6-10 0-2C10-13 20 2 0 13Z"/>}
      <path strokeWidth="2.5" d="M-43 10v9m5-8v4m70-40 9 1"/>
    </g>
  );
}

export function Flash({ p, size = 1 }: { p: number; size?: number }) {
  if (p <= 0 || p >= 1) return null;
  return (
    <g transform={`rotate(${p * 21}) scale(${(.4 + .8 * Math.sin(p * Math.PI)) * size})`} opacity={1 - ease(p,.56,1)}>
      <path fill={paper} d="M-12-21L-9-74L10-24L56-59L24-9L74 0L21 13L54 57L8 25L-20 67L-17 22L-70 43L-31 6L-72-23L-22-14L-39-53Z"/>
      <path d="M-56-41l-12-9m96-15 6-14m36 52 13-6M-47 56l-9 11m111-40 17 8"/>
    </g>
  );
}

export function Caption({ x, y, children, size = 31, angle = -6, amount = 1 }: {
  x: number; y: number; children: ReactNode; size?: number; angle?: number; amount?: number;
}) {
  if (amount <= 0) return null;
  return (
    <text transform={at([x,y], angle, amount)} fontSize={size} fill={ink} stroke={paper} strokeWidth="5"
      paintOrder="stroke" textAnchor="middle" fontFamily="var(--marker)" fontWeight="700">{children}</text>
  );
}

export function Star({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <path transform={at([x,y],0,size)} fill={paper} strokeWidth="3.5" d="M0-18Q0-2 14 0Q1 1-1 18Q-1 2-14 0Q-1-1 0-18Z"/>;
}

export function Plane() {
  return (
    <g fill={paper}>
      <path d="M-95-16L128-20L-28 39L-41 8Z"/>
      <path d="M-41 8L128-20L-24 16L-28 39Z" fill={ink}/>
      <path d="M-24 16L128-20L-2 48Z"/>
      <path d="M-68-9l16 8m-3-10 11 7m32 24 13 15m-4-16 11 11m-2-13 9 8" strokeWidth="2.6"/>
    </g>
  );
}

type Mood = "smirk" | "focus" | "effort" | "shades" | "shock" | "zen" | "grin";

function Expression({ mood }: { mood: Mood }) {
  if (mood === "shades") return <>
    <path fill={ink} d="M262 156l32 3 8-6 36-1 5 7 8-7 36-4q1 33-21 33-14 1-22-18-7 24-27 22-20-2-23-25Z"/>
    <path stroke={paper} strokeWidth="3" d="M306 171l10-11m0 15 12-14m32 8 9-12"/>
    <path d="M321 212q31 6 42-11"/>
  </>;
  if (mood === "shock") return <>
    <path d="M287 163c-4-38 53-40 50 1 0 34-49 31-50-1Zm51-3c1-37 46-35 45-1 2 34-46 38-45 1Z" strokeWidth="4"/>
    <path d="M323 161h1m45-5h1" strokeWidth="7"/>
    <path d="M323 211q8-17 19-4 4 15-10 14-13-1-9-10ZM299 126l12-3m43 0 12 2"/>
  </>;
  if (mood === "effort") return <>
    <path d="M301 144l23 15-22 6m69-23-24 18 21 4M319 137l9 10m9 0 7-16M305 208Q329 181 365 200L363 218Q334 211 305 222Z"/>
    <path strokeWidth="3" d="M307 214q23-14 56-6m-43-9 2 17m14-23v21m13-19-2 20m-53-38 8-5m69 3 7 5"/>
  </>;
  if (mood === "focus") return <>
    <path d="M290 141l38 16m14-1 35-20M298 150q8 31 29 11m17-1q16 25 28-12M315 156v7m47-11v8M318 214l42-5"/>
    <path d="M299 180l15 4m38-5 15-5m-42-48 7 10 4-14m-3 98 16-1" strokeWidth="3"/>
  </>;
  return <>
    {mood === "zen" ? <path d="M299 160q11 15 24 0m18 0q12 15 24-1"/> :
      <path className="blink" d="M311 163v1m37-3v1" strokeWidth="7"/>}
    {mood === "grin" ? <>
      <path fill={paper} d="M294 196q33 13 78-9-33 64-78 9Z"/>
      <path strokeWidth="3" d="M304 206q32 9 59-8m-39 4 2 15m12-17 1 14"/>
    </> : <path d="M306 208q37 11 54-10m-6-2 10 4M339 143l19-5"/>}
  </>;
}

type Pose = {
  x: number; y?: number; scale?: number; lean?: number; crouch?: number; tilt?: number;
  left?: Point; right?: Point; mood?: Mood; step?: number;
};

// The two endpoints of each arm live in scene coordinates so a prop and a
// hand can follow exactly the same arc through a crouch, jump or throw.
export function Hero({ x, y = 318, scale = 1, lean = 0, crouch = 0, tilt = 0,
  left, right, mood = "smirk", step = 0 }: Pose) {
  const sy = -98 + crouch;
  function arm(side: number, target?: Point) {
    const sx = side * 38 + lean;
    const [u,v] = target ? [(target[0] - x) / scale, (target[1] - y) / scale] : [side * 46, -58 + crouch];
    const dx = u - sx, dy = v - sy;
    const bend = Math.min(42, Math.max(4, (118 - Math.hypot(dx,dy)) * .58));
    const ex = (sx + u) * .5 + side * bend, ey = (sy + v) * .5 + bend * .78;
    return <path strokeWidth="6.2" d={`M${sx} ${sy} Q${ex} ${ey} ${u} ${v}`}/>;
  }
  return (
    <g transform={at([x,y],0,scale)} strokeWidth="5.6">
      {[-1,1].map(side => {
        const foot = side * 49 + step * side;
        const up = Math.max(0, step * side * .6);
        return <g key={side}>
          <path d={`M${side*25} ${-53+crouch}L${side*(33+crouch*.65)} ${-26-up}L${foot} ${-6-up}`} strokeWidth="7"/>
          <path transform={`translate(${foot} ${-up}) scale(${side} 1)`} fill={paper} d="M-7-4Q-5-19 14-11Q32-10 30 0L-7-1Z"/>
        </g>;
      })}
      <path d={`M${lean-25} ${sy-47} Q${lean-51} ${sy-13} -41 ${sy+53} Q0 ${sy+62} 43 ${sy+53} Q${lean+48} ${sy-25} ${lean+24} ${sy-49}Z`} fill={paper}/>
      <g transform={`translate(${lean*.7} ${sy+1}) scale(.8) translate(-313 -274)`}><ShirtMark/></g>
      {arm(-1,left)}
      {arm(1,right)}
      <g transform={`translate(${lean} ${sy-22}) rotate(${tilt}) scale(.82) translate(-320 -237)`}>
        <OpHead/>
        <Expression mood={mood}/>
      </g>
    </g>
  );
}

export function Grip({ where, tilt = 0 }: { where: Point; tilt?: number }) {
  return <path transform={at(where,tilt)} d="M-7-7q8-6 14 1 6 7-2 13-11 5-15-2-3-5 3-12Zm9 0-2 5m7-2-2 5" fill={paper} strokeWidth="3.6"/>;
}
