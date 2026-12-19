"use client";

import { useEffect, useState } from "react";
import { PetButton } from "./pet-companion";
import { Sky } from "./sky";
import "./desk.css";

const lines = ["literally me", "bug fought back.", "dear JavaScript,", "deployed on friday."];

function Face() {
  return (
    <g className="head">
      <path className="hair" d="M319 101Q316 76 341 60M321 96Q331 78 353 81M314 99Q311 81 301 78" />
      <path className="skull" fill="var(--paper)" d="M325 98C280 93 256 117 247 151Q235 199 258 225Q272 244 311 247C353 251 389 238 397 191Q403 151 384 126Q365 97 318 98Z" />
      <path d="M253 131Q246 141 244 161M267 232L280 240M397 173L398 159M345 98L335 97" strokeWidth="1.9"/>
      <g className="normal-face">
        <g className="blink">
          <path strokeWidth="7" d="M272 173l1 3M317 171v4"/>
        </g>
        <path d="M267 207L277 208L306 207Q317 206 327 199M325 197L329 202" strokeWidth="4.4" />
      </g>
      <g className="shock-face">
        <path d="M260 156l24 23m0-25-23 26m45-29 25 27m-1-27-23 29" />
        <path fill="currentColor" d="M269 216Q264 194 285 193Q315 189 321 216Q291 210 269 216" />
      </g>
      <g className="rage-face">
        <path d="M250 152l29 14m20-2 35-18M268 172l1 3M310 169v4M259 211Q287 191 326 209L324 218L260 221ZM275 207v11M291 204l1 12M309 206v11" />
      </g>
    </g>
  );
}

function Desk() {
  return (
    <>
      <path strokeWidth="4.1" d="M12 396Q98 392 212 394L367 395Q440 393 505 395L591 394M35 407Q142 409 264 406L439 407L569 405" />
      <path strokeWidth="2.2" d="M27 399l103-1M207 404l212-2M414 391l71 2M458 409l77 1M41 407l-1 34M54 408l-1 19M552 407l1 34M540 407l1 25M50 412l-7 7m8-1-7 7m505-13-6 7m7-1-7 5" />
      <g className="mug" strokeWidth="3.6">
        <path className="steam" d="M394 312C378 290 415 289 395 263M410 313C393 299 426 291 417 276" strokeWidth="3" />
        <path d="M433 343C466 328 463 375 431 373M434 351Q453 341 434 366" />
        <path fill="var(--paper)" d="M375 330Q375 387 385 391Q413 397 429 390Q436 374 435 330Q408 324 375 330Z"/>
        <path d="M377 332Q399 339 434 332M388 355l7 1M409 356l7-1M394 370l13-2M426 382l5-6m-7 12 6-6" strokeWidth="3" />
      </g>
    </>
  );
}

function Laptop() {
  return (
    <g className="laptop">
      <path fill="var(--paper)" d="M162 379L360 376Q365 391 351 393L173 393Q166 393 162 379Z"/>
      <path fill="var(--paper)" d="M124 259Q120 250 132 250L267 247Q278 247 280 256L310 378L162 380Z"/>
      <path strokeWidth="2" d="M135 257l135-3 30 120-133 1ZM161 358L178 374M166 355l15 18M164 366l5 6M180 365l7 8M276 281l13 51M182 386l94-2M339 382l-12 1M312 384h5" />
      <path d="M192 302L177 317L198 330M218 295L208 335M230 301L250 313L236 328" strokeWidth="5.5" />
    </g>
  );
}

function Cartoon() {
  return (
    <svg viewBox="0 0 600 480" className="ink cartoon" strokeWidth="5.2" aria-hidden="true">
      <g className="margins" strokeWidth="3.2">
        <path className="glint" d="M105 167Q106 187 88 190Q107 189 111 209Q110 190 128 186Q108 187 105 167Z"/>
        <path d="M57 230l-2 17M47 239l17-2M433 207l1 20M423 218l21-2M156 60l1 13M150 67l13-2" />
        <path className="glint small-star" d="M502 179Q505 197 491 202Q506 200 511 218Q509 200 525 194Q507 198 502 179Z" />
        <path className="night-only" d="M207 30l2 22M199 43l20-4M557 247l13-4M563 239l2 12M84 285v12M77 291h15"/>
        <path className="annotation" pathLength="1" d="M129 124C149 158 206 150 191 129C177 110 161 167 227 166M213 154L229 166L213 176" />
      </g>
      <Desk />
      <g className="coder">
        <path d="M285 231Q272 243 268 301M345 236Q366 251 364 319L359 376" fill="var(--paper)"/>
        <path className="typing" fill="var(--paper)" d="M343 279Q372 357 335 362L286 367Q272 369 278 353Q282 346 318 342Q326 340 317 311"/>
        <path className="typing ticks" strokeWidth="2.6" d="M291 327l7 9M302 322l1 10M313 327l-4 8"/>
        <Face />
        <g className="finger" fill="var(--paper)" strokeWidth="4.5">
          <path d="M342 287Q428 323 439 244L436 224Q421 214 421 193Q420 175 433 179L431 158Q432 149 443 155L443 115Q445 98 456 111L458 156Q467 151 472 163Q483 158 484 174L483 206Q482 218 463 226Q477 344 358 335"/>
          <path d="M433 179Q456 196 442 201L428 194M443 155L444 177M458 156L459 184Q462 192 472 183L472 163M472 182Q476 190 483 181" />
          <path d="M423 121l-17-9M423 140l-23 1M476 116l11-15M480 132l26-6"/>
        </g>
      </g>
      <Laptop />
      <g className="punch" fill="var(--paper)">
        <path d="M270 302L294 275L261 278L309 246L280 249L314 225L286 229L333 197"/>
        <path d="M291 221L276 157L314 145L330 210Z" fill="currentColor" />
        <path d="M322 202C304 183 296 154 316 132L350 121Q386 111 386 131Q402 138 394 153Q409 160 397 175Q410 201 369 207Q342 216 322 202Z"/>
        <path d="M357 138L385 131M362 158L394 153M370 179L398 175M325 158Q339 122 357 144Q362 151 344 166L349 179"/>
        <path d="M282 128l-30-27M296 121l-8-31M400 111l32-31M412 126l34-10"/>
      </g>
      <g className="ghost" fill="var(--paper)" strokeWidth="4">
        <path d="M318 206Q291 189 293 157C296 109 365 106 368 157Q370 179 355 193L364 215L347 208L329 222Z"/>
        <path d="M305 156l10 10m0-11-10 11m30-11 10 10m0-11-10 11M316 181l14-1M305 117q-14-9 18-12t29 4q0 7-39 7"/>
      </g>
    </svg>
  );
}

export function DeskScene() {
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const gag = playing ? ((count - 1) % 3) + 1 : 0;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPlaying(false), 2800);
    return () => clearTimeout(timer);
  }, [playing, count]);

  return (
    <div className="scene" data-gag={gag}>
      <Sky />
      <span className="note" aria-live="polite">{lines[gag]}</span>
      <Cartoon />
      <div className="desk-pet"><PetButton /></div>
      <button type="button" className="detonator" aria-label="Do not press. Play a cartoon gag"
        onClick={() => { setPlaying(true); setCount((n) => n + 1); }}>
        <svg viewBox="0 0 100 68" className="ink" strokeWidth="4" aria-hidden="true">
          <path fill="var(--paper)" d="M10 44Q45 30 90 44L90 59Q52 66 10 59Z"/>
          <g className="plunger">
            <path stroke="#181616" fill="#ec4c3c" d="M19 46L19 31C19 1 81 3 81 30L82 46Q53 54 19 46Z" />
            <path stroke="#ffdbbe" d="M29 29Q32 21 41 21" />
            <path stroke="#221718" strokeWidth="2.5" d="M63 45l13-11m-7 12 7-7m-19 6 16-14" />
          </g>
          <path className="ticks" d="M9 12l7 6M1 28l8 3M86 15l6-8M89 28l9-4" strokeWidth="3"/>
        </svg>
        <span className="warning">do NOT press</span>
        <svg viewBox="0 0 90 44" className="ink warning-arrow" aria-hidden="true" strokeWidth="2.8">
          <path d="M87 30Q32 55 9 5M5 22L9 4L27 13"/>
        </svg>
      </button>
    </div>
  );
}
