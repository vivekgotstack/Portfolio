"use client";
import { sourceMark } from "@/lib/portfolio";

import { useEffect, useRef, useState } from "react";
import { ExitArm } from "./pet-exit";
import { PetButton, useDeskPet } from "./pet-companion";
import { Sky } from "./sky";
import { BugHunt } from "./bug-hunt";
import { Disaster, disasters } from "./dev-disasters";
import { InboxFace, InboxProps } from "./inbox-skits";
import { OpHead, OpSmile, ShirtMark } from "./op-art";
import { playDisasterSound } from "./disaster-audio";
import "./desk.css";

const replies = [
  ["“unpaid trial?”", "try this."],
  ["“for exposure?”", "here. exposed."],
  ["“we’re a family.”", "put me up for adoption."],
  ["“one tiny change?”", "one tiny finger."],
  ["“fuck you money?”", "still saving. here’s a deposit."],
  ["“can you do it cheaper?”", "this bit’s free."],
  ["“work this weekend?”", "read between the knuckles."],
  ["“any last words?”", "just the one, dickhead."],
];
const inbox = ["call", "reply", "receipt"] as const;
type Gag = typeof inbox[number] | "clock" | "coffee" | "disaster";

function Face({ gag }: { gag: Gag | "idle" }) {
  return (
    <g className="head">
      <OpHead />
      <g className="normal-face" transform="translate(-10 5)"><OpSmile /></g>
      <InboxFace gag={gag} />
      <g className="suspicious" strokeWidth="3.8">
        <path d="M254 149q11-14 26-6M301 151l28-3M256 165q12-10 27-3q-7 16-27 3ZM302 165q15-6 28 1q-15 13-28-1Z"/>
        <path d="M264 162v4M312 165v4" strokeWidth="6"/>
        <path d="M258 177l12 2m38 0 14-2M272 209q19-8 42 1m-29 6 13 1" strokeWidth="3"/>
      </g>
      <g className="rage-face">
        <path d="M250 147l32 16m15 0 38-22M257 163q10 35 26 3m16 0q16 30 33-11" strokeWidth="5"/>
        <path d="M266 161v9M310 160v10M348 139l7-9m0 0 6 6m-1 4-6 4 3 6"/>
        <path fill="currentColor" d="M256 211Q278 179 317 199L323 219Q297 211 261 222Z"/>
        <path fill="var(--paper)" strokeWidth="2" d="M261 207q23-21 54-7l-1 7q-30-5-53 7ZM277 198v8m18-10v8"/>
        <path d="M258 183l-8 2m76-7 9-2m-10 5 7 2m-41 42 13-1m-21-69 3 5 4-11" strokeWidth="2.5"/>
      </g>
      <g className="smug" strokeWidth="4">
        <path d="M258 161q8-17 25-4M299 156q14-17 29-3M261 142l16-5m22 1 22-7"/>
        <path d="M257 189q32 13 77-7q-11 28-45 27q-20 1-32-20Z" fill="var(--paper)"/>
        <path d="M259 197q40 12 71-6m-61 5 4 9m14-10 1 13m16-15 1 14m13-18 1 11m-35 20 18-2m30-39 6 6" strokeWidth="2.2"/>
      </g>
      <g className="glare" strokeWidth="3.4">
        <path d="M289 142l48 21-3 6-36-11ZM351 164l41-17-3 12-38 12Z" fill="currentColor"/>
        <path d="M302 161q13 30 32 8m20 3q13 20 30-10M326 168v5m50-7v5" strokeWidth="4.8"/>
        <path d="M342 161l7 27-11 3m-21 17 44 2m-33 6 21 2m-50-34 15 4m51-1 12-5m-46-42 9 8 1-14"/>
        <path d="M278 163l13 16m-11-8 12 16m-9-6 10 13m-3-2 3 5m21-65 20 3m-6-12 27 3m-9 13 12-6m12 61 8-4m-9 10 7-4" strokeWidth="2"/>
      </g>
      <g className="wired">
        <path d="M269 142C232 144 236 204 268 200Q296 199 295 171Q293 141 269 142ZM329 137C287 139 293 200 329 199C375 199 372 134 327 137Z" strokeWidth="4"/>
        <path className="pupils" d="M276 168v2M337 166v3" strokeWidth="8"/>
        <path d="M279 217q8-14 23-5t-7 14q-15 2-16-9ZM255 129l23-5M315 119l23-3M348 125l-4 8" strokeWidth="3.4" />
      </g>
      <g className="wince" strokeWidth="5">
        <path d="M256 157l27 17-30 6m72-30-25 22 31 3M262 138l21 17m14-4 18-20"/>
        <path d="M262 211q20-32 55-9l8 17-61 3Z" fill="var(--paper)"/>
        <path d="M264 213l57-5m-41-10 3 20m14-20 2 21m12-19 3 19m-54-32 14-4m40-3 15 3" strokeWidth="2.4"/>
      </g>
    </g>
  );
}

function Desk() {
  return (
    <>
      <path strokeWidth="4.1" d="M12 396Q98 392 212 394L367 395Q440 393 505 395L591 394M35 407Q142 409 264 406L439 407L569 405" />
      <path strokeWidth="2.2" d="M27 399l103-1M207 404l212-2M414 391l71 2M458 409l77 1M41 407l-1 34M54 408l-1 19M552 407l1 34M540 407l1 25M50 412l-7 7m8-1-7 7m505-13-6 7m7-1-7 5" />
    </>
  );
}

function DeskProp() {
  return (
    <g className="mug" strokeWidth="3.6">
      <g className="day-only">
        <g className="alarm" fill="var(--paper)">
          <path d="M390 378l-7 13 9-1 5-10m21-2 7 13 7-1-7-16M405 327v-9m-6-1 12-1"/>
          <path d="M371 337q-8-19 13-21l6 7-18 17ZM421 322q13-16 23 1l-2 13Z"/>
          <path d="M406 324c-45-1-44 64-1 62 44 1 43-64-1-62Z"/>
          <path d="M406 330c-35-1-35 51 0 50 34 0 32-51-1-50ZM405 335v3m19 16h-3m-29 1h-4m17 17v3" strokeWidth="2.4"/>
          <path d="M405 343v13l11 6m-12-5 1-1"/>
          <path className="ring" d="M371 308l-6-7m16 6-3-11m62 11 8-10m-2 17 10-5" strokeWidth="3"/>
        </g>
      </g>
      <g className="night-only">
        <path className="steam" d="M394 312C378 290 415 289 395 263M410 313C393 299 426 291 417 276" strokeWidth="3" />
        <path d="M433 343C466 328 463 375 431 373M434 351Q453 341 434 366" />
        <path fill="var(--paper)" d="M375 330Q375 387 385 391Q413 397 429 390Q436 374 435 330Q408 324 375 330Z"/>
        <path d="M377 332Q399 339 434 332M388 355l7 1M409 356l7-1M394 370l13-2M426 382l5-6m-7 12 6-6" strokeWidth="3" />
      </g>
    </g>
  );
}

function TypingArm() {
  return (
    <g className="typing" fill="var(--paper)" strokeWidth="4.6">
      <path d="M337 265Q354 253 359 284Q364 306 363 327Q364 342 350 342Q338 342 339 323L331 287"/>
      <path d="M330 289Q345 283 360 288L356 271Q347 252 331 264Q324 269 330 289Z"/>
      <path d="M330 283Q343 278 357 281M336 293l5-1" strokeWidth="2.6" fill="none"/>
      <g className="typing-wrist">
        <path d="M339 319Q339 327 330 333L318 339Q310 342 310 353L310 363Q312 372 320 366Q324 373 330 367Q339 371 341 358L342 353Q366 344 363 322"/>
        <path d="M320 366l1-11m9 12 2-11m-5-16q7 0 11 6" fill="none" strokeWidth="3.2"/>
        <path className="typing-taps" d="M303 341l-5-5m12 1-3-8m10 5 3-6" strokeWidth="2.8" fill="none"/>
      </g>
    </g>
  );
}

function Laptop() {
  return (
    <g className="laptop">
      <path d="M299 378l-1-6 16-1 1 6m2 0 1-6h14v6m3 0v-6l13-1 1 7" strokeWidth="3.2" fill="var(--paper)"/>
      <path fill="var(--paper)" d="M162 379L360 376Q365 391 351 393L173 393Q166 393 162 379Z"/>
      <path fill="var(--paper)" d="M124 259Q120 250 132 250L267 247Q278 247 280 256L310 378L162 380Z"/>
      <path strokeWidth="2" d="M135 257l135-3 30 120-133 1ZM161 358L178 374M166 355l15 18M164 366l5 6M180 365l7 8M276 281l13 51M182 386l94-2M339 382l-12 1M312 384h5" />
      <path d="M192 302L177 317L198 330M218 295L208 335M230 301L250 313L236 328" strokeWidth="5.5" />
    </g>
  );
}

function Cartoon({ gag, stunt }: { gag: Gag | "idle"; stunt: number }) {
  const { leaving } = useDeskPet();
  return (
    <svg data-source={sourceMark} viewBox="0 0 600 480" className="ink cartoon" strokeWidth="5.2" aria-hidden="true">
      <g className="margins" strokeWidth="3.2">
        <path className="glint" d="M105 167Q106 187 88 190Q107 189 111 209Q110 190 128 186Q108 187 105 167Z"/>
        <path d="M57 230l-2 17M47 239l17-2M433 207l1 20M423 218l21-2M156 60l1 13M150 67l13-2" />
        <path className="glint small-star" d="M502 179Q505 197 491 202Q506 200 511 218Q509 200 525 194Q507 198 502 179Z" />
        <path className="night-only" d="M207 30l2 22M199 43l20-4M557 247l13-4M563 239l2 12M84 285v12M77 291h15"/>
      </g>
      <Desk />
      <g key={"coder-" + stunt} className="coder">
        <path className="torso" d="M265 393L268 301Q272 243 288 218L337 216Q366 251 364 319L359 393" fill="var(--paper)"/>
        <ShirtMark />
        <TypingArm />
        <Face gag={gag} />
        {leaving && <ExitArm />}
        <g className="finger" fill="var(--paper)" strokeWidth="4.5">
          <path d="M342 287Q428 323 439 244L436 224Q421 214 421 193Q420 175 433 179L431 158Q432 149 443 155L443 115Q445 98 456 111L458 156Q467 151 472 163Q483 158 484 174L483 206Q482 218 463 226Q477 344 358 335"/>
          <path d="M433 179Q456 196 442 201L428 194M443 155L444 177M458 156L459 184Q462 192 472 183L472 163M472 182Q476 190 483 181" />
          <path d="M423 121l-17-9M423 140l-23 1M476 116l11-15M480 132l26-6"/>
        </g>
      </g>
      <Laptop />
      <InboxProps gag={gag} />
      <DeskProp />
      {gag === "disaster" && <Disaster key={stunt} index={stunt} />}
    </svg>
  );
}

export function DeskScene() {
  const { selected, leaving, speak } = useDeskPet();
  const [stunt, setStunt] = useState(-1);
  const sound = useRef<(() => void) | null>(null);
  const nextMail = useRef(0);
  const [reply, setReply] = useState(-1);
  const [action, setAction] = useState<{ gag: Gag; pet: typeof selected } | null>(null);
  const gag = !leaving && action?.pet === selected ? action.gag : "idle";
  const dancing = gag === "coffee" || gag === "clock";
  const busy = leaving || gag !== "idle";

  useEffect(() => {
    if (!action) return;
    const duration = gag === "idle" ? 0 : dancing ? 3600 : gag === "disaster" ? 5400 : gag === "reply" ? 3500 : 4800;
    const timer = setTimeout(() => setAction(null), duration);
    return () => clearTimeout(timer);
  }, [action, gag, dancing]);

  useEffect(() => {
    if (gag === "disaster") return;
    sound.current?.();
    sound.current = null;
  }, [gag]);
  useEffect(() => () => sound.current?.(), []);

  function play(gag: Gag) {
    if (leaving || (action && (gag !== "disaster" || action.gag !== "disaster"))) return;
    if (gag === "disaster") {
      const next = (stunt + 1) % disasters.length;
      setStunt(next);
      sound.current?.();
      sound.current = playDisasterSound(next);
    }
    if (gag === "clock" || gag === "coffee") speak();
    if (gag === "reply") setReply((previous) => (previous + 1) % replies.length);
    setAction({ gag, pet: selected });
  }

  function openMail() {
    if (busy) return;
    play(inbox[nextMail.current]);
    nextMail.current = (nextMail.current + 1) % inbox.length;
  }

  const caption = leaving ? "nothing personal." :
    gag === "reply" ? replies[reply] :
    gag === "receipt" ? ["“we pay in exposure.”", "so does a fucking trench coat."] :
    gag === "call" ? ["“this meeting’s a fucking funeral.”", "“Vivek, your mic’s ON.”"] :
    gag === "disaster" ? disasters[stunt].lines :
    gag === "clock" ? ["it’s six in the morning.", "why is there a fucking encore?"] :
    gag === "coffee" ? ["who gave it espresso?", "that was a lethal dose."] :
    null;

  return (
    <div className="scene" data-gag={gag} data-exit={leaving}>
      <Sky disabled={busy} />
      <span className="note" aria-live="polite" aria-atomic="true">
        {Array.isArray(caption) ? (
          <span key={gag + stunt} className="exchange"><span>{caption[0]}</span><span>{caption[1]}</span></span>
        ) : caption}
      </span>
      <Cartoon gag={gag} stunt={stunt} />
      <BugHunt />
      <button type="button" className="laptop-control" onClick={openMail} disabled={busy} aria-label="Play the next laptop gag" title="Check the inbox" />
      <button type="button" className="coffee day-only" disabled={busy || !selected} aria-label="Ring the alarm for a pet dance"
        title={selected ? "Start the morning dance" : "Revive your pet first"} onClick={() => play("clock")} />
      <button type="button" className="coffee night-only" disabled={busy || !selected} aria-label="Start the midnight pet dance"
        title={selected ? "Espresso after dark" : "Revive your pet first"} onClick={() => play("coffee")} />
      <div className="desk-pet"><PetButton performing={dancing} /></div>
      <button type="button" className="enter-key" aria-label="Do not press. Play the next developer disaster"
        disabled={busy && gag !== "disaster"} onClick={() => play("disaster")}>
        <svg data-source={sourceMark} viewBox="0 0 100 68" className="ink" strokeWidth="4" aria-hidden="true">
          <path fill="currentColor" d="M7 51L92 49L94 60Q53 65 6 61Z"/>
          <g className="keycap">
            <path fill="var(--paper)" d="M7 56L16 21L82 19L92 55Q43 59 7 56Z"/>
            <path fill="currentColor" d="M12 43L16 17L81 15L86 42Q56 46 12 43Z" />
            <path stroke="var(--paper)" strokeWidth="3" d="M62 22l1 9-27 1m8-8-9 8 9 6"/>
            <path strokeWidth="2" d="M15 47l-4 6m10-5-4 6m9-5-3 5m51-7-3 6m10-7-4 7m8-5-2 5" />
          </g>
          <path className="ticks" d="M8 8l6 4M2 24l6 2M80 9l5-7M89 16l8-4" strokeWidth="3"/>
        </svg>
        <span className="warning">{gag === "disaster" ? "next fuckup ↻" : "do NOT press"}</span>
        <svg data-source={sourceMark} viewBox="0 0 90 44" className="ink warning-arrow" aria-hidden="true" strokeWidth="2.8">
          <path d="M87 30Q32 55 9 5M5 22L9 4L27 13"/>
        </svg>
      </button>
    </div>
  );
}
