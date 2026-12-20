import "./meltdown.css";

const paper = "var(--paper)";

// These layers follow the existing scene's paint order: torso, face,
// background props and foreground effects, all in the same 600 × 480 frame.
export function Soot() {
  return (
    <g strokeWidth="3.2">
      <g className="prod-ash">
        <path d="M288 259l-9 12m17-7-12 17m12-6-7 14m61-33-15 33m23-23-11 19m8 3-5 12m-13-37-8 15" />
        <path fill={paper} d="M349 281q37 7 28 58-4 29-33 19l1-13 12-10-15-33" />
        <path d="M349 299l11 17m-6-21 9 13m2 24 9 4m-16 9 8 4m-16-36 8 15" strokeWidth="2.1"/>
      </g>
    </g>
  );
}

export function Panic() {
  return (
    <g strokeWidth="3.5">
      <g className="prod-doubt">
        <path d="M261 149q9-9 26-3m22-11 24-5M256 165q20-10 33-4-16 19-33 4ZM305 160q19-13 32-3-14 18-32 3Z"/>
        <path d="M268 164v3m50-8v4" strokeWidth="5.5"/>
        <path d="M270 205q15 5 37-2l8 3m-33 6 14 1"/>
      </g>
      <g className="prod-panic">
        <path fill={paper} d="M271 143c-31-2-33 49 1 47 29 2 29-46-1-47ZM326 138c-35-3-38 58 1 53 34-1 33-53-1-53Z" />
        <path d="M281 164v2m59-4v2" strokeWidth="6.3"/>
        <path d="M257 136l23-8m28-6 29 5M279 213q-2-22 21-15t3 22q-21 4-24-7Z" />
        <path className="prod-sweat" d="M369 135q-19 29-5 30 16 0 5-30Z" fill={paper} />
      </g>
      <g className="prod-ash">
        <path fill="currentColor" d="M261 138l17-9-9 10 20-4 10 8 24-15-3 9 24-10-4 16 27-11-10 18 21-6-14 21 20-2-20 20 8 5-32 4 8 8-18-7-12 6-24-9-11 7 4-7-19 4 6-9-20 1 8-13-15-9 15-6-12-6 18-4Z"/>
        <path fill={paper} d="M275 146c-29-1-29 42 1 41 26 0 25-42-1-41ZM325 144c-31 1-30 45 2 43 32-1 27-44-2-43Z" />
        <path d="M275 168v1m48-2v1" strokeWidth="5"/>
        <path d="M266 212l18-1 9 3 18-3M279 217l17 4m-12-100 15 5m-5-11 14 6m-37 80-9 2m81 0-11 10m21-13-14 18m17-10-7 9" strokeWidth="2.7"/>
        <path className="prod-tear" fill={paper} d="M340 183q-15 22-2 23 11 0 2-23Z"/>
        <path className="prod-smoke" d="M338 75C307 45 366 49 337 14M352 77C344 59 378 55 356 37" strokeWidth="3.2"/>
      </g>
    </g>
  );
}

export function Server() {
  return (
    <g className="prod-server" fill={paper} strokeWidth="4.5">
      <path d="M433 167l114-3 25 18 1 193-20 17-128 1Z"/>
      <path fill="currentColor" d="M443 180l93-1 2 91-99 1Z"/>
      <path d="M549 168l4 222m4-38 10-9m-9 19 10-9m-9 19 8-8" strokeWidth="2.5"/>
      <g stroke="none" textAnchor="middle" fontFamily="var(--marker)" fontWeight="700">
        <text x="487" y="307" fontSize="31" fill="currentColor">PROD</text>
        {[3, 2, 1].map((n) => (
          <text key={n} className="prod-digit" x="487" y="253" fontSize="69" style={{animationDelay: (3 - n) * .67 + .33 + "s"}}>{n}</text>
        ))}
      </g>
      <path d="M438 320l102-1-1 23-101 2Zm-1 36 104-1-1 22-104 3Z" />
      <path d="M449 332h49m-51 37 50-2m25-36h4m-4 36h4"/>
      <g className="prod-beacon">
        <path d="M459 165l3-24q16-37 48-7l6 29Z" fill="currentColor"/>
        <path d="M471 150q1-14 12-15" stroke={paper}/>
        <path d="M445 145l-27-6m40-21-18-21m43 9-3-31m30 35 19-22m-4 47 31-12" />
      </g>
    </g>
  );
}

function MushroomCloud() {
  return (
    <g className="prod-mushroom" strokeWidth="5.4" fill={paper}>
      <path d="M219 377Q275 317 243 250L208 158L371 153L349 229Q313 286 382 378Z" />
      <path d="M226 174Q270 185 310 176L368 159Q325 218 331 261L314 239L306 290L293 233L284 260L265 212L263 244Z" fill="currentColor"/>
      <path d="M187 200C119 224 81 166 128 133C110 103 148 60 195 71C208 30 265 33 289 47C327 11 388 38 391 69Q460 48 470 114C522 125 505 195 448 186Q434 222 394 211Q361 236 321 211Q290 233 263 210C241 231 202 225 187 200Z" />
      <path d="M192 72q16 5 19 19m79-44q-18 15-12 27m109-2q-10 5-12 18m59 32q12-15 37-9M130 133q25-8 38 12m21 57q-8-13 4-29m73 36q-11-12-4-21m59 23q8-10 18-10m55 9q11-20-5-36m58 12q-16-2-22-16" />
      <path d="M208 134q-7-21 14-26l41 14q-6 37-55 12ZM334 119l49-20c24 39-28 64-49 20ZM294 135l-12 25 19-8 15 8-10-27Z" fill="currentColor" />
      <path d="M239 163q13 29 84 16l32-15M269 173l-3 18m23-11-2 12m20-12 1 11m16-13 4 11" strokeWidth="4" />
      <path d="M155 261Q185 236 246 237M346 237Q471 237 442 268Q419 291 294 294C160 295 122 270 155 261Z" fill="none" />
      <path d="M92 144l-41-22 13 25-38-1m70 54L45 232m450-30 46 9-15 12 44 14m-69-132 34-36M177 291l-22 22m239-21 21 21M171 54l-16-22m269 16 8-19" fill="none"/>
      <path d="M203 352q-2-19 31-16l23-17 19 35 9-27 21 21 25-24 13 14q39-7 40 9 54-18 59 11 39-10 48 15 47-4 53 17L60 390q3-30 48-24 8-19 37-10 16-28 58-4Z" />
      <path d="M129 160l8 10m-1-13 9 10m46-66 9-4m231 52 15-7m-15 15 16-8M263 297l-8 22m17-19-6 23m67-23 5 9m3-11 4 8M118 380l64-2m172-1 98 4" strokeWidth="2.7"/>
    </g>
  );
}

export function Fallout() {
  return (
    <>
      <g className="prod-blast">
        <path fill="currentColor" d="M23 57L256 76L208 20L330 58L403 6L390 73L565 22L519 117L592 138L523 185L590 257L522 261L579 378L362 330L233 391L193 343L20 376L78 268L12 270L95 191L4 147L84 135Z"/>
        <MushroomCloud />
      </g>
      <g className="prod-ash">
        <path fill={paper} d="M146 258l28-1 21 38 25-18 25 24 21-45 28 102-129 7Z" strokeWidth="2.2" opacity=".78" />
        <path d="M189 264l13 30-8 4 14 15-9 10 16 20-5 27m-2-56 32-25 23 4 18-15m-80 45-28 9-8 20m32-44-30-16-12 4m98-3 3 29 15 13-4 25" strokeWidth="3.6"/>
        <path className="prod-smoke" d="M169 247c-29-27 32-48-6-85M185 239q-12-18 0-33t1-25" strokeWidth="3"/>
      </g>
      <g className="prod-verdict" fill={paper} strokeWidth="4">
        <path d="M414 37L571 27L581 213L420 219Z" />
        <path d="M424 44l136-8m-115 54 101-6m-106 57 117-8" strokeWidth="2.5"/>
        <g transform="rotate(-3 497 127)" stroke="none" textAnchor="middle" fill="currentColor" fontWeight="700">
          <text x="497" y="73" fontSize="28" fontFamily="var(--pencil)">WAR CRIMES</text>
          <text className="prod-sentence" x="497" y="168" fontSize="26" fontFamily="var(--pencil)">Life in</text>
          <text className="prod-sentence" x="497" y="196" fontSize="27" fontFamily="var(--pencil)">IT support.</text>
        </g>
        <g className="prod-stamp">
          <path fill="currentColor" d="M404 97l172-17 7 46-173 19Z" />
          <text x="495" y="125" fontFamily="var(--marker)" fontWeight="700" fontSize="36" textAnchor="middle" stroke="none" transform="rotate(-6 495 111)">GUILTY</text>
        </g>
        <path d="M418 366h139l4 18-150 3Z" />
        <g className="prod-gavel" fill="currentColor">
          <path d="M484 319l97-4q13 6 0 14l-96 3ZM449 303l43-1 2 53-44 3Z" />
          <path d="M438 304l65-2 1 12-66 1ZM438 347l66-2 1 11-66 3Z" />
          <path d="M457 324v12m6-13v6m51-7 46-1" stroke={paper} strokeWidth="2.3" />
        </g>
        <path className="prod-knock" d="M429 359l-17-8m19-2-13-17m91 26 14-10" />
      </g>
    </>
  );
}
