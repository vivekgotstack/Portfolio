import { sourceMark } from "@/lib/portfolio";
import { PetArt, type PetId } from "./pet-art";
import "./pet-exit.css";

// Draw inside the coder so the shoulder stays attached even while he leans.
// Each child starts at the end of its parent, including the blade in the fist.
export function ExitArm() {
  return (
    <g transform="translate(334 283)" fill="var(--paper)" strokeWidth="4.8">
      <g className="exit-upper">
        <path d="M-1 -13Q19 -16 56 -12C73 -12 74 12 57 13Q29 16 1 13"/>
        <path d="M11 -13q5 7 1 25m4-24 2 9" strokeWidth="2.6"/>
        <g transform="translate(57 0)">
          <g className="exit-swing">
            <path d="M-2 -10Q15 -15 55 -9L55 10Q26 14 -1 11Q-11 10 -11 2" />
            <path d="M0 -6l3 4m0 0 6 -1" strokeWidth="2.5"/>
            <g transform="translate(55 0)">
              <g className="exit-hand">
                <g className="exit-knife">
                  <path d="M-8 10L9 10Q11 38 -4 54Z" strokeWidth="3.8"/>
                  <path d="M4 18l-2 14" strokeWidth="1.8"/>
                  <path d="M0 -23v34" strokeWidth="9"/>
                  <path d="M-13 12l26 1" strokeWidth="5.5"/>
                </g>
                <path d="M-14 -6Q-14 -14 -4 -14L8 -13Q18 -13 15 -4L14 6Q14 13 5 12L-6 11Q-16 10 -14 -6Z"/>
                <path d="M15 -5l-8 -1m7 7h-7m-20-8q15-4 13 3l-5 5m19 5h-5" strokeWidth="3"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

export function PetExit({ id, playing }: { id: PetId; playing: boolean }) {
  return (
    <svg data-source={sourceMark} viewBox="0 0 130 125" className="ink pet-exit" data-playing={playing} data-pet={id} aria-hidden="true" strokeWidth="3.7">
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
                <path className="exit-rest" d="M33 45v3M60 44v3" strokeWidth="5.5" />
                <g className="exit-eyes">
                  <path d="M22 43C21 30 43 30 42 44C41 58 21 56 22 43ZM51 43C52 29 73 30 72 43C71 59 50 56 51 43Z" />
                  <path className="exit-pupils" d="M31 43v2M60 43v2" strokeWidth="4" />
                  <path d="M23 31q8-1 12-6m22 0 12 6" strokeWidth="3" />
                </g>
                <path className="exit-squint" d="M24 38l15 7-14 4m45-12-15 8 15 5" strokeWidth="4" fill="none" />
                <path className="exit-gasp" d="M39 62C36 51 56 49 55 61Q49 70 39 62Z" fill="currentColor" />
                <path className="exit-ticks" d="M107 34l13-19M113 43l19-8M112 51l13 2" strokeWidth="3.5" />
                <path className="exit-sweat" d="M82 33q-11 14-4 16q10 2 4-16Z" />
              </g>
            )}
          </g>
          {playing && <path className="exit-paw" fill="var(--paper)" d="M78 82Q65 54 58 61Q52 62 55 71L68 91M57 65l4 4" />}
        </g>
      </g>
      {playing && (
        <>
          <g className="exit-burst" strokeWidth="3">
            <path fill="var(--paper)" d="M22 5L38 17L51 4L50 21L65 26L49 32L46 45L34 34L19 40L24 29L10 20L28 21Z" />
            <path d="M53 -1l12-12M63 11l19-7M16 33l-14 5M16 10L5 0" />
          </g>
          <path className="exit-drops" fill="#c81723" stroke="none"
            d="M11 61Q0 66 2 70Q6 74 11 61ZM2 53Q-10 52 -8 57Q-6 61 2 53ZM18 69Q10 78 15 80Q19 81 18 69Z" />
        </>
      )}
    </svg>
  );
}
