"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { OpHead, ShirtMark } from "./op-art";
import "./contact-cartoon.css";

const paper = "var(--paper)";

function CloseUp() {
  return (
    <g className="brew-close">
      <g transform="translate(-188 -129) scale(1.5)" strokeWidth="4">
        <path d="M277 218Q258 248 265 357M345 218Q370 268 359 365M263 251Q217 280 227 358M355 249Q388 267 379 349"/>
        <ShirtMark />
        <g className="brew-head">
          <OpHead />
          <g className="brew-focus">
            <path d="M302 146L325 158M332 155L349 147M311 161h.4M333 164h.3M299 226Q318 230 340 227M302 231Q317 243 335 234"/>
            <path fill="currentColor" d="M302 222Q307 211 333 216L339 222Z"/>
          </g>
          <g className="brew-glower">
            <path d="M302 139l28 12 20-10M326 154Q302 143 299 157Q299 167 314 166L326 159Q347 172 348 157Q345 144 326 154ZM310 157h.4m27-1h.5" />
            <path d="M294 216Q298 195 318 197Q345 192 351 214L347 207Q323 221 298 209M300 218Q321 246 344 218" />
            <path fill="currentColor" d="M307 198L337 197Q324 212 307 198Z"/>
          </g>
          <g className="brew-yell">
            <path d="M293 140l24 3-11 7m-12-4 21-2m12 1q6-14 17-2l9-2-25 5 14 11M286 184l-12 30m93-33 6 17"/>
            <path d="M279 205Q292 197 328 193Q371 184 371 213Q369 230 340 233L291 234Q266 227 279 205Z"/>
            <path fill="currentColor" d="M282 205Q348 185 366 199Q347 197 326 207Q304 216 282 205Z"/>
          </g>
          <g className="brew-clench" strokeWidth="3.3">
            <path d="M277 135l34 7-22-19m8 17-19 3m42 0q14-16 30-8l-18 6m-26-24 9 16q1-14 12-16M266 182q18-22 19-33l-2 24 4-12M351 150q12 24 8 33l11-35M283 197q24-44 56-9m-50-2 11-11 21 5 14 4m-31-7 7-9q18 1 18 14M296 211q5 12-3 14m18-16-1 13 7 3m-15 5 8-3 8 4"/>
            <path d="M275 145l-6 18-14 12m117-39 7 21-4 27" strokeWidth="2.5"/>
          </g>
        </g>
        <path className="brew-elbow" fill={paper} d="M284 366Q261 335 260 299Q248 254 217 240Q194 226 173 270L154 356M203 275q7 21-19 28l6-12"/>
      </g>
    </g>
  );
}

function Spill() {
  return (
    <g className="brew-spill">
      <g className="brew-pan">
        <path d="M117 475Q177 285 246 209M370 199Q421 255 466 457M226 225L193 166L182 176M387 154l22-27" />
        <g transform="translate(-46 -72) scale(1.14)">
          <OpHead/>
          <path d="M280 193Q299 112 353 140Q379 151 377 197Q344 213 280 193ZM285 185Q313 160 375 181M315 121l16-4m-9-3 7 8M292 168q27-37 76-6"/>
          <ShirtMark/>
        </g>
        <g className="brew-spray" fill={paper}>
          <path d="M273 463Q161 415 12 302Q-81 221 87 313L214 400Q13 165 19 36Q30-11 109 75Q193 157 241 298Q129 1 223-28Q263-27 307 287Q380 58 471 64Q542 99 348 349Q568 112 569 221Q527 313 304 463Z"/>
          <path d="M252 401Q210 346 179 284M306 360Q360 283 332 348L321 362M182 360L119 341L155 326M222 91l20 13M246 281l4 36M40 77l2 6M465 128l-4 6" strokeWidth="4"/>
        </g>
        <path className="brew-drops" fill={paper} d="M153 64q-4-23 25-23l-1 24ZM386 57q-27-28-3-36q22-3 3 36ZM42 272q-3-32 16-17l1 18ZM119 337q-44-84 4-63l34 51ZM476 267q19-49 34-28q1 21-34 28Z"/>
      </g>
    </g>
  );
}

function Drink() {
  return (
    <g className="brew-drink">
      <path d="M177 207Q139 259 153 395M268 203Q308 278 307 396M161 267Q103 293 110 400"/>
      <path fill="currentColor" d="M216 269Q206 282 213 332Q217 344 226 332Q228 258 216 269Z"/>
      <path className="brew-arm" strokeWidth="8" d="M292 283Q434 422 401 280"/>
      <g transform="translate(-171 -84) scale(1.24)">
        <OpHead />
        <g className="brew-look">
          <path d="M323 171h.4M348 168h.5M313 149l15 5m14-4 12-6M310 207Q328 215 350 206" />
        </g>
        <g className="brew-sip">
          <path d="M302 162q8 8 18-3m11-2q10 11 20-3M337 203q6-6 15 0l-6 7Z" />
        </g>
        <g className="brew-regret">
          <path d="M302 164q0-17 19-14q15 2 11 17q-3 15-18 11q-10-1-12-14ZM334 163q2-22 21-15q11 4 7 18q-4 11-17 9q-9-1-11-12Z" strokeWidth="3.7"/>
          <path d="M323 168h.3m31-3h.5M305 209l32 2m-23 6 13 1" />
          <path d="M307 184l12 2m25-4 9-1m-54-43 16-3m32-2 14 1" strokeWidth="2.5"/>
        </g>
      </g>
      <path className="brew-swallow" d="M280 233q30 22 8 42" fill={paper}/>
    </g>
  );
}

function Cup() {
  return (
    <g className="brew-cup" fill={paper} strokeWidth="6.4">
      <path d="M319 275Q355 273 325 338L315 343M319 289Q341 276 322 316" fill="none"/>
      <path d="M211 226Q221 280 248 378L315 379Q321 284 329 232L303 228Z"/>
      <path d="M212 226Q288 257 329 232Q289 220 212 226Z"/>
      <text x="275" y="301" textAnchor="middle" transform="rotate(-3 275 301)" textLength="78" lengthAdjust="spacingAndGlyphs"
        fontFamily="var(--marker)" fontSize="42" fill="currentColor" stroke="none">DECAF</text>
      <path d="M244 312l65-4m-53 11 36-2" strokeWidth="3"/>
      <g className="brew-grip">
        <path d="M340 289q-26-12-28 1-14 7-3 15-7 19 26 14 16-15 5-30Z"/>
        <path d="M312 291l12 4m-14 10 13 2" strokeWidth="4"/>
      </g>
    </g>
  );
}

export function ContactCartoon() {
  const [take, setTake] = useState(0);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    if (!playing) setTake((previous) => previous + 1);
    setPlaying(!playing);
  }

  return (
    <button type="button" className="contact-comic" onClick={toggle}
      aria-label={playing ? "Skip to the last frame" : take ? "Replay the decaf sketch" : "Play the coffee sketch"}>
      <svg key={take} viewBox="0 0 528 396" className="ink" strokeWidth="7" aria-hidden="true"
        data-mode={playing ? "roll" : take ? "end" : "intro"}
        onAnimationEnd={(event) => { if (event.animationName === "coffee-credit") setPlaying(false); }}>
        <CloseUp />
        <Spill />
        <Drink />
        <Cup />
        <text className="brew-credit" x="400" y="60" textAnchor="middle" stroke="none" fill="currentColor" transform="rotate(5 400 60)">DECAF?!</text>
      </svg>
      <span className="coffee-caption">
        {playing ? "skip to the punchline ↠" : take ? <><RotateCcw size={18} />What the actual fuck.</> : <><Play size={19} />Watch me make coffee</>}
      </span>
    </button>
  );
}
