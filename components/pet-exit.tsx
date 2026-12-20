import { PetArt, type PetId } from "./pet-art";
import "./pet-exit.css";

export function PetExit({ id, playing }: { id: PetId; playing: boolean }) {
  return (
    <svg viewBox="0 0 130 125" className="ink pet-exit" data-playing={playing} aria-hidden="true" strokeWidth="3.7">
      <g className="exit-puddle" fill="#c81723" stroke="none">
        <path d="M2 113Q4 108 34 109Q61 105 91 111Q129 111 114 116Q80 121 27 118Q-7 119 2 113Z" />
        <ellipse cx="123" cy="116" rx="4" ry="2" />
        <path d="M73 116Q77 132 81 131Q85 130 82 115Z" />
      </g>
      <g className="exit-body">
        <g className="exit-flinch">
          <PetArt id={id} />
          <g className="exit-crosses">
            <path d="M26 39L38 50M27 50L38 39M54 39L66 51M55 51L66 39" />
          </g>
          {playing && (
            <g className="exit-shock" fill="var(--paper)" strokeWidth="2.5">
              <path d="M25 43C24 34 41 33 40 44C39 55 24 54 25 43ZM52 43C53 32 69 33 68 43C67 56 51 53 52 43Z" />
              <path d="M31 44v1M59 43v1M28 30l8 1M57 31l10-3" strokeWidth="3" />
              <path d="M40 61C39 51 54 53 53 61Q46 59 40 61Z" fill="currentColor" />
              <path d="M107 34l13-19M113 43l19-8M112 51l13 2" strokeWidth="3.5" />
            </g>
          )}
        </g>
      </g>
      {playing && (
        <>
          <g className="exit-arm" fill="var(--paper)" strokeWidth="4.3">
            <path d="M-36 -12L-4 -15Q6 -14 5 -7Q5 1 -3 1L-34 5" />
            <g className="exit-swing">
              <path d="M-4 -15L33 -21L35 -7L-2 1Q-17 0 -10 -12" />
              <path d="M31 -2L43 0Q44 16 28 28Z" strokeWidth="3.4" />
              <path d="M42 -35L37 -1" strokeWidth="8" />
              <path d="M27 -18Q28 -29 45 -25Q54 -23 50 -13L47 -5Q42 1 30 -4Q23 -7 27 -18Z" />
              <path d="M50 -18l-8 -1M50 -12l-8 -1M24 -4l25 5" strokeWidth="3" />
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
