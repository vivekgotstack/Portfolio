export type PetId = "mochi" | "byte" | "pip";

export function PetTail({ id }: { id: PetId }) {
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

// The same ground line and pivot points let each animal share the jump and wave.
export function PetArt({ id, upright = false }: { id: PetId; upright?: boolean }) {
  return (
    <svg viewBox="0 0 130 125" width={upright ? 130 : undefined} height={upright ? 125 : undefined} overflow="visible" aria-hidden="true" className="ink animal" strokeWidth="3.6">
      {!upright && <PetTail id={id} />}
      <g className={upright ? "bully-face" : "pet-breathe"}>
        {!upright && <>
        <path fill="var(--paper)" d="M36 60Q25 76 22 104Q20 113 29 113L40 112Q47 117 54 113L86 114Q98 112 95 98Q94 83 78 57Z" />
        <path d="M71 91Q55 87 60 108Q53 108 54 113M39 92L39 109M42 105Q51 105 50 111" />
        </>}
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
          <path className="blink" d="M33 45v3M60 44v3" strokeWidth="5.5" />
          {upright && <path className="brows" d="M22 33L40 41M54 41L73 31" strokeWidth="5.6" />}
        </g>
        <g className="pet-wave" visibility={upright ? "hidden" : undefined}>
          <path fill="var(--paper)" d="M29 86Q15 81 14 89Q12 95 27 98" />
        </g>
      </g>
    </svg>
  );
}
