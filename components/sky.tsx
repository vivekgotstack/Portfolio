"use client";
import { sourceMark } from "@/lib/portfolio";

import { useDayNight } from "./site-header";

// Crayon lines run past the contour and leave gaps between strokes.
export function Sky({ disabled }: { disabled: boolean }) {
  const switchTime = useDayNight();
  return (
    <button type="button" className="sky" disabled={disabled} onClick={switchTime} aria-label="Switch between day and night" title="Flip the sky">
      <svg data-source={sourceMark} className="ink" viewBox="0 0 150 150" strokeWidth="3.8" aria-hidden="true">
        <defs>
          <filter id="wax" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence baseFrequency=".47" numOctaves="3" seed="13" result="texture" />
            <feDisplacementMap in="SourceGraphic" in2="texture" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g className="day-only">
          <g className="rays">
            <path d="M72 19L69 4M93 22L99 11M113 35L125 24M129 53L139 48M131 73L147 74M130 95L140 98M113 116L125 128M94 129L98 141M73 131L72 146M50 126L43 139M32 112L23 120M21 93L7 97M19 71L3 69M21 49L12 45M33 34L20 20M50 22L45 11"/>
          </g>
          <path fill="#f6f6f6" d="M73 30Q43 27 33 57C19 96 55 130 91 117C140 100 124 28 73 30Z" stroke="none" />
          <g filter="url(#wax)" stroke="#c8c8c8">
            <path d="M45 43L69 31L38 53L84 32L32 65L97 36L32 75L104 41L31 84L111 47L34 92L116 54L37 99L119 62L43 106L119 71L48 112L118 81L58 116L116 90L65 120L108 102L83 117" strokeWidth="7.6" />
            <path d="M32 58L63 29M35 79L83 29M45 92L95 35M51 103L110 41M59 109L116 58M69 118L121 71M90 117L119 90" stroke="#8c8c8c" opacity=".7" strokeWidth="3"/>
          </g>
          <path d="M74 30Q46 26 34 55C18 98 58 130 93 116C139 99 124 28 71 30M37 48Q29 64 31 75M98 114L88 118" />
          <g className="blink" strokeWidth="5"><path d="M57 69L58 72M87 67V71"/></g>
          <path d="M57 85Q73 101 92 82M89 82L94 83" strokeWidth="3"/>
        </g>
        <g className="night-only">
          <path d="M91 20C55 10 17 38 22 82Q27 128 78 130Q112 130 130 94Q75 105 71 61Q68 35 91 20Z" fill="#fff" stroke="#111" strokeWidth="5" />
          <path d="M47 32L77 22L32 49L71 30L28 64L66 40L26 76L64 52L28 88L66 63L31 97L66 73L36 103L70 81L43 110L76 88L51 116L83 94L61 121L92 99L71 124L105 101L84 125L119 100" stroke="#ddd" strokeWidth="6" filter="url(#wax)" />
          <path stroke="#111" strokeWidth="3.4" d="M91 20C57 10 17 38 22 82Q27 128 78 130Q112 130 130 94Q75 105 71 61Q68 35 92 20M34 75q5 6 10-1M52 70q6 5 10-2M42 89q12 4 16-4" />
          <path className="glint" fill="#fff" strokeWidth="2" d="M110 29Q109 53 92 54Q109 54 114 74Q112 56 133 50Q113 51 110 29ZM134 16L131 24L123 27L132 28L136 38L137 28L146 24L138 24Z" />
        </g>
      </svg>
    </button>
  );
}
