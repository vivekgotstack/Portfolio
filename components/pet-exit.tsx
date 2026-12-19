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
          <g className="exit-arm" fill="var(--paper)" strokeWidth="5">
            <path d="M-109 -4Q-86 -51 -43 -38Q-35 -37 -36 -22Q-63 -20 -95 19" />
            <g className="exit-swing">
              <path d="M-48 -38Q-13 -34 10 -40L21 -15Q-6 -9 -46 -21" />
              <path d="M16 -19L28 -29L61 8Q39 6 16 -19Z" strokeWidth="3.5" />
              <path d="M-2 -53L23 -25" strokeWidth="9" />
              <path d="M4 -40Q13 -55 23 -43L32 -32Q34 -24 18 -13Q6 -8 1 -19Q-8 -29 4 -40Z" />
              <path d="M23 -42l-8 8M27 -35l-7 7M27 -14l10-8" strokeWidth="3" />
            </g>
          </g>
          <g className="exit-burst">
            <path fill="var(--paper)" d="M17 20L27 34L42 26L37 43L50 51L31 54L25 72L18 56L1 61L10 46L-3 32L13 35Z" />
            <path d="M51 23l11-10M56 34l13-4M1 71l-8 10" />
          </g>
          <path className="exit-drops" fill="#c81723" stroke="none"
            d="M11 61Q0 66 2 70Q6 74 11 61ZM2 53Q-10 52 -8 57Q-6 61 2 53ZM18 69Q10 78 15 80Q19 81 18 69Z" />
        </>
      )}
    </svg>
  );
}
