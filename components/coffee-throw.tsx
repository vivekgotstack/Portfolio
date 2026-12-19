import { PetArt, type PetId } from "./pet-art";
import "./coffee-throw.css";

// The shoulder, paw and mug share the desk's coordinate system. At 20%, 32%
// and 41% the paw meets the handle. After release the mug spins independently.
export function CoffeeThrow({ pet }: { pet: PetId | null }) {
  return (
    <g className="coffee-throw" strokeWidth="4">
      {pet && (
        <g className="bully">
          <path fill="var(--paper)" d="M486 267Q469 299 483 349L541 348Q551 302 531 266Z" />
          <path d="M495 348L488 392L470 391M526 348L539 391L556 390M536 287Q575 303 548 327L540 321" />
          <path d="M502 313L504 315M541 336Q573 347 567 315Q572 300 579 311" />
          <path className="toss-arm" d="M491 292Q484 345 446 354" strokeWidth="6"/>
          <g className="toss-paw">
            <path fill="var(--paper)" d="M446 343Q433 345 437 359Q450 370 458 353Q457 342 446 343Z"/>
          </g>
          <g transform="translate(457 202) scale(.96)">
            <PetArt id={pet} upright />
          </g>
        </g>
      )}
      <g className="whoosh">
        <path d="M445 121Q503 111 541 147M451 131Q483 125 506 138M429 139L448 135" strokeWidth="3"/>
      </g>
      <g className="coffee-burst">
        <path d="M390 171Q357 145 331 155L269 125L292 162L218 175L286 191L253 241L323 205L353 233Z" fill="var(--paper)"/>
        <path d="M254 148l-32-22M276 215l-36 31M312 127l-10-35M258 199l-43 9" />
      </g>
      <g className="coffee-stain" fill="currentColor" stroke="none">
        <path d="M361 156Q354 153 344 166Q339 175 322 176Q293 176 309 187Q323 195 338 186Q346 185 345 199Q342 227 352 219Q356 217 354 199Q350 186 364 182Q379 172 368 167Z" />
        <ellipse cx="328" cy="203" rx="4" ry="6" />
        <circle cx="311" cy="156" r="4" />
        <path d="M283 173Q260 160 268 175Q272 180 283 173ZM353 144Q353 126 363 128Q369 136 353 144Z" />
      </g>
      <g className="bonk" transform="rotate(-11 204 164)">
        <text x="199" y="168" fontSize="40" fontWeight="700" fontFamily="var(--marker)" textAnchor="middle" stroke="none" fill="currentColor">THUNK!</text>
      </g>
    </g>
  );
}
