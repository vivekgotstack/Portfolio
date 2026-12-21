import { sourceMark } from "@/lib/portfolio";
export type PetId = "mochi" | "byte" | "pip";

function PetTail({ id }: { id: PetId }) {
  return (
    <g className="tail" fill="var(--paper)" strokeWidth="3.6">
      {id === "mochi" && <>
        <path d="M81 103Q112 112 110 82C108 60 128 61 124 72Q123 75 120 80Q126 122 81 114" />
        <path d="M111 80l8-1m-8 11 8-1" strokeWidth="2.1"/>
      </>}
      {id === "byte" && <path d="M77 110C95 124 119 109 119 85Q116 60 126 56Q92 59 92 84Q93 95 77 95M101 68L101 80L111 75L109 85L118 82" />}
      {id === "pip" && <path d="M79 102C107 119 124 95 116 78Q106 63 107 81C88 66 119 52 126 78Q134 130 79 114" />}
    </g>
  );
}

// Three extra cels for the turn. The brush crosses in front of the back view.
function FoxTurn() {
  const profile = <>
    <path d="M57 94Q46 118 20 109Q4 104 3 66Q14 78 33 75Q44 78 48 93M15 99L19 85L26 94L31 85" />
    <path d="M51 62Q31 73 34 99Q35 114 57 113L76 114Q91 112 82 105L75 102L82 72M53 93Q68 94 59 108L66 112" />
    <path d="M51 38L39 15L66 29L84 15L83 37Q95 39 100 55L125 61Q121 74 86 79L76 86L52 70L35 71L45 63L32 60Z" />
    <path d="M49 27L55 42L62 35ZM119 61L126 62L122 67Z" fill="currentColor" />
    <path d="M82 51v3" strokeWidth="5" />
    <path d="M77 66Q87 58 99 66L110 67" strokeWidth="2.6" />
  </>;
  return (
    <g fill="var(--paper)" className="fox-turn">
      <g className="fox-right">{profile}</g>
      <g className="fox-back">
        <path d="M44 64Q28 91 34 108Q40 116 57 112Q80 115 89 109Q100 88 78 62" />
        <path d="M34 36L23 7L51 27Q62 24 75 27L107 7L97 37L111 49L102 50L109 57Q66 83 19 59L28 52L16 48Z" />
        <path d="M48 59l11 5 6-8 8 7" strokeWidth="2.4" />
        <path className="fox-brush" d="M57 104Q34 89 46 66Q57 45 54 30Q87 43 83 72Q81 93 68 104M44 74L56 63L63 73L71 63L82 69" />
      </g>
      <g className="fox-left" transform="translate(130 0) scale(-1 1)">{profile}</g>
      <path className="fox-streak" fill="none" strokeWidth="2.7" d="M2 84Q-11 93 29 99M18 104l28 2M96 99Q146 94 124 83M112 76l15 1" />
    </g>
  );
}

export function PetArt({ id, performing = false }: { id: PetId; performing?: boolean }) {
  return (
    <svg data-source={sourceMark} viewBox="0 0 130 125" overflow="visible" aria-hidden="true" className="ink animal" strokeWidth="3.6">
      {performing && id === "pip" && <>
        <path className="pip-shadow" d="M17 114Q62 110 105 115Q63 121 17 114" fill="currentColor" stroke="none" />
        <path className="pip-dust" d="M14 109l-16 -6m15-1 -6-9m97 13 16-10m-9 16 15-1" strokeWidth="2.8" />
      </>}
      <g className="pet-pose">
        <PetTail id={id} />
        <g className="pet-breathe">
          <path fill="var(--paper)" d="M36 60Q25 76 22 104Q20 113 29 113L40 112Q47 117 54 113L86 114Q98 112 95 98Q94 83 78 57Z" />
          <path d="M71 91Q55 87 60 108Q53 108 54 113M39 92L39 109M42 105Q51 105 50 111" />
          <g className="pet-head" fill="var(--paper)">
            {id === "mochi" && (
              <>
                <path d="M21 40L17 10Q19 6 39 25Q51 21 65 24L86 7L86 37Q104 75 54 74Q5 76 21 40Z" />
                <path d="M23 42L16 56L20 60M44 25L46 33M52 24L53 29M61 24L60 31M23 54L4 50M21 58L3 61M77 52L101 48M78 57L102 60" strokeWidth="2.8" />
                <path d="M40 57Q42 61 47 56Q51 61 55 56M45 53L49 53L47 56Z" strokeWidth="2.6" />
              </>
            )}
            {id === "byte" && (
              <>
                <path d="M19 39L12 4Q17 1 42 25Q59 21 65 26L92 3L85 42L98 50L87 51L91 57Q65 61 48 76Q34 65 10 55L18 50H7Z" />
                <path fill="currentColor" d="M19 16L27 24L22 33ZM85 16L80 33L73 27Z" />
                <path d="M20 49Q33 44 42 60L50 62Q67 44 86 49M43 65L50 65L47 69Z" strokeWidth="2.6"/>
              </>
            )}
            {id === "pip" && (
              <>
                <path d="M19 38C-4 25 -4 70 20 60Q54 92 84 61C118 66 106 26 86 38Q80 18 58 16Q73 2 55 6Q43 8 40 17Q24 22 19 38Z"/>
                <path d="M46 37Q19 20 25 51C13 79 88 81 76 52Q80 19 46 37ZM12 46L15 50M95 46L92 51" />
                <path d="M35 60Q48 65 61 56" strokeWidth="2.8" />
              </>
            )}
            {performing && id !== "byte"
              ? <path d="M27 48q6-10 12-1M54 47q5-10 12 0" fill="none" />
              : <path className="blink" d="M33 45v3M60 44v3" strokeWidth="5.5" />}
            {performing && id === "pip" && <path d="M36 60Q49 65 61 56Q52 74 36 60Z" fill="currentColor" strokeWidth="2" />}
          </g>
          <g className="pet-wave">
            <path fill="var(--paper)" d="M29 86Q15 81 14 89Q12 95 27 98" />
          </g>
          {performing && id !== "byte" && <path className="pet-other-paw" fill="var(--paper)" d="M80 85Q99 79 101 88Q104 96 81 98" />}
        </g>
      </g>
      {performing && id === "byte" && <FoxTurn />}
      {performing && id === "mochi" && (
        <g className="mochi-notes" strokeWidth="3.2">
          <path d="M10 26C-5 22 -4 37 7 33Q12 33 10 26L8 9L19 10" />
          <path d="M111 38C98 35 98 48 108 45Q112 44 111 38L109 21L124 17L126 35C112 30 114 44 124 41Q127 41 126 35" />
        </g>
      )}
    </svg>
  );
}
