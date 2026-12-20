import { PetArt, type PetId } from "./pet-art";
import "./coffee-throw.css";

// The shoulder, paw and mug share the desk's coordinate system. At 20%, 32%
// and 41% the paw meets the handle. After release the mug spins independently.
export function CoffeeThrow({ pet }: { pet: PetId }) {
  return (
    <g className="coffee-throw" strokeWidth="4">
      <g className="bully">
        <g className="bully-body">
          <path fill="var(--paper)" d="M486 267Q469 299 483 349L541 348Q551 302 531 266Z" />
          <path d="M495 348L488 392L470 391M526 348L539 391L556 390M536 287Q575 303 548 327L540 321" />
          <path d="M502 313L504 315M541 336Q573 347 567 315Q572 300 579 311" />
        </g>
        <g className="paw-gesture">
          <path className="toss-arm" d="M491 292Q461 305 481 332" strokeWidth="6"/>
          <g className="toss-paw">
            <path fill="var(--paper)" d="M446 343Q433 345 437 359Q450 370 458 353Q457 342 446 343Z"/>
          </g>
        </g>
        <g className="rising-head">
          <g transform="translate(457 202) scale(.97)">
            <PetArt id={pet} upright />
          </g>
        </g>
        <g className="backhand" fill="var(--paper)" strokeWidth="5">
          <path d="M491 282Q470 230 455 204L423 222Q435 263 480 303" />
          <path d="M455 204Q474 173 484 149Q486 129 470 134L453 154L464 99Q460 84 447 95L435 146L437 77Q430 60 419 77L416 145L407 90Q397 79 391 93L397 152L386 121Q376 114 374 127L389 195Q393 218 423 222Z" />
          <path d="M398 151l6 20M417 145l1 17M435 146l-3 16M453 155Q427 177 441 193M408 196l13 5" fill="none" strokeWidth="3" />
        </g>
        <path className="palm-impact" d="M378 119L353 74L382 88L396 48L406 84L433 64M393 222L384 245M404 219L419 248" fill="none" strokeWidth="5" />
      </g>
      <g className="whoosh">
        <path d="M438 261Q476 300 439 329M426 264Q457 284 438 306M445 244l8 12" strokeWidth="3"/>
      </g>
      <g className="coffee-burst">
        <path d="M391 181L346 157L374 147L356 101L395 129L419 90L425 141L459 130L434 176L457 201L412 200L388 233Z" fill="var(--paper)"/>
        <path d="M353 125l-17-18M374 206l-24 25M387 110l-7-19" />
      </g>
      <g className="coffee-stain night-only" fill="currentColor" stroke="none">
        <path d="M361 156Q354 153 344 166Q339 175 322 176Q293 176 309 187Q323 195 338 186Q346 185 345 199Q342 227 352 219Q356 217 354 199Q350 186 364 182Q379 172 368 167Z" />
        <ellipse cx="328" cy="203" rx="4" ry="6" />
        <circle cx="311" cy="156" r="4" />
        <path d="M283 173Q260 160 268 175Q272 180 283 173ZM353 144Q353 126 363 128Q369 136 353 144Z" />
      </g>
      <g className="bonk" transform="rotate(-11 146 181)">
        <text x="137" y="180" fontSize="40" fontWeight="700" fontFamily="var(--marker)" textAnchor="middle" stroke="none" fill="currentColor">THUNK!</text>
      </g>
      <g className="deadpan" strokeWidth="3" fill="var(--paper)">
        <path fill="currentColor" d="M251 135L295 151L296 162L258 149ZM312 156L372 126L357 150L310 164ZM349 178L379 157L364 192L338 199ZM302 165L303 191L291 196L311 202L321 194L312 196Z"/>
        <path d="M257 155Q275 147 292 164Q270 177 257 155ZM319 164Q339 145 358 155Q345 174 319 164Z"/>
        <path className="side-eye" d="M274 155v7M337 155v7" strokeWidth="8"/>
        <path d="M265 175L286 178M325 174L346 172M281 212L305 210L326 213M293 219L313 219M301 230L324 225M275 130L302 136L336 122M294 119L322 116M297 140L304 150L311 137" fill="none" />
        <path d="M264 182l19 10m-18-5 17 11m-15-5 13 11m66-4 19-11m-22 17 19-11m-22 17 20-11m-29 20 21-9m-30 18 19-9m-28 15 14-5M277 139l10 6m54-13 14-9" strokeWidth="1.8"/>
      </g>
    </g>
  );
}
