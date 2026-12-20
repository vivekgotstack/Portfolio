import { PetArt, type PetId } from "./pet-art";
import "./pet-exit.css";

export function PetExit({ id, playing }: { id: PetId; playing: boolean }) {
  return (
    <svg viewBox="0 0 130 125" className="ink pet-exit" data-playing={playing} data-pet={id} aria-hidden="true" strokeWidth="3.7">
      <g className="exit-puddle" fill="#c81723" stroke="none">
        <path d="M2 113Q4 108 34 109Q61 105 91 111Q129 111 114 116Q80 121 27 118Q-7 119 2 113Z" />
        <ellipse cx="123" cy="116" rx="4" ry="2" />
        <path d="M73 116Q77 132 81 131Q85 130 82 115Z" />
      </g>
      <g className="exit-body">
        <g className="exit-flinch">
          <PetArt id={id} />
          <g className="exit-expression">
            <path className="exit-crosses" d="M26 39L38 50M27 50L38 39M54 39L66 51M55 51L66 39" />
            {playing && (
              <g className="exit-shock" fill="var(--paper)" strokeWidth="2.5">
                <g className="exit-eyes">
                  <path d="M22 43C21 30 43 30 42 44C41 58 21 56 22 43ZM51 43C52 29 73 30 72 43C71 59 50 56 51 43Z" />
                  <path className="exit-pupils" d="M31 43v2M60 43v2" strokeWidth="4" />
                </g>
                <path d="M23 31q8-1 12-6m22 0 12 6" strokeWidth="3" />
                <path className="exit-gasp" d="M39 62C36 51 56 49 55 61Q49 70 39 62Z" fill="currentColor" />
                <path className="exit-ticks" d="M107 34l13-19M113 43l19-8M112 51l13 2" strokeWidth="3.5" />
                <path className="exit-sweat" d="M82 33q-11 14-4 16q10 2 4-16Z" />
              </g>
            )}
          </g>
          {playing && <path className="exit-paw" fill="var(--paper)" d="M72 81q-6-16-15-12q-7 3-1 12l10 12" />}
        </g>
      </g>
      {playing && (
        <>
          <g className="exit-arm" fill="var(--paper)" strokeWidth="4.5">
            <ellipse cx="-21" cy="-4" rx="8" ry="10" stroke="none" />
            <g className="exit-upper">
              <path d="M-41 -14Q-37 -20 -26 -15L7 -5Q16 1 10 11Q7 17 -4 14L-40 5" />
              <path d="M-19 -9l-4 14m7-10 -2 7" strokeWidth="2.1" />
              <g className="exit-swing">
                <path d="M-2 -4Q13 -13 33 -18L40 -4Q20 9 7 14Q-6 18 -8 6" />
                <path d="M-4 -1l-3 3" strokeWidth="2.3" />
                <g className="exit-hand">
                  <path d="M36 -2L48 0Q48 16 34 28Z" strokeWidth="3.4" />
                  <path d="M46 -36L41 -1" strokeWidth="8" />
                  <path d="M30 -19Q33 -28 46 -25Q57 -24 54 -14L51 -5Q47 1 34 -4Q26 -7 30 -19Z" />
                  <path d="M54 -18l-8 -1M53 -12l-8 -1M29 -4l25 5M31 -17q9 -5 14 1l-5 4" strokeWidth="3" />
                </g>
              </g>
            </g>
          </g>
          <g className="exit-burst">
            <path fill="var(--paper)" d="M18 8L29 18L47 8L43 22L54 31L37 34L29 46L22 34L7 39L14 29L3 17L17 20Z" />
            <path d="M48 2l11-10M53 14l13-4M7 46l-8 10" />
          </g>
          <path className="exit-drops" fill="#c81723" stroke="none"
            d="M11 61Q0 66 2 70Q6 74 11 61ZM2 53Q-10 52 -8 57Q-6 61 2 53ZM18 69Q10 78 15 80Q19 81 18 69Z" />
        </>
      )}
    </svg>
  );
}
