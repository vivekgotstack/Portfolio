import "./dev-disasters.css";

const paper = "var(--paper)";

function Leak() {
  return (
    <>
      <g className="before-enter" transform="rotate(-5 86 116)">
        <path fill={paper} d="M13 53L127 51L162 85L164 211L17 214ZM127 51L125 85L162 85"/>
        <text x="86" y="119" textLength="122" lengthAdjust="spacingAndGlyphs">.gitignore</text>
        <path strokeWidth="2.5" d="M35 136l98-4m-98 49 88-2m-87 13 42-1"/>
        <text x="81" y="166">.env</text>
        <path className="strike-env" pathLength="1" d="M35 164l94-16-89 9 86 7"/>
      </g>
      <g className="after-enter">
        <g className="world">
          <path fill={paper} d="M88 95C-2 88-13 229 91 225C187 226 178 87 88 95Z"/>
          <path fill="currentColor" d="M30 129l19-19 24-9 5 14-17 11 10 11-21 16-3 13-20-15ZM49 163l15 5 17 11-10 15-9 15-8-21ZM103 100l33 12 16 23-27 11-16-14-16-2 2-16ZM113 144l24 8-2 18-18 35-11-17 1-11-18-8 5-19Z"/>
          <path d="M29 101l-8-14M14 115l-12-6m146-4 12-16m-1 29 15-8"/>
          <path d="M49 215l-9 15m92-14 11 11" strokeWidth="3"/>
        </g>
        <g className="leak-banner">
          <path fill={paper} d="M12 5L163 12L168 86L9 79Z"/>
          <text x="89" y="40" transform="rotate(3 89 40)">.env</text>
          <path fill="currentColor" d="M11 44l155 5 2 37L9 79Z"/>
          <text x="89" y="74" transform="rotate(3 89 74)" style={{ fill: paper }}>PUBLIC</text>
        </g>
      </g>
    </>
  );
}

function Drop() {
  return (
    <>
      <g className="falling-db">
        <path fill={paper} d="M24 45C24 11 150 13 152 44L151 146C148 178 24 176 24 144Z"/>
        <path d="M24 43C29 74 153 70 152 44M25 81C34 112 150 105 151 78M25 117C31 146 146 141 151 111M39 79l5 1m-4 33 6 2m-5 31 5 2"/>
        <text x="88" y="52">PROD</text>
      </g>
      <g className="after-enter">
        <path d="M9 219q43-12 81-5t75 3m-120 8 69 2" />
        <g className="tombstone">
          <path fill={paper} d="M32 211L30 162C27 93 144 92 144 157L148 213Z"/>
          <path d="M56 199l-3-37q-2-35 36-36m18 3 14 10" strokeWidth="2.4"/>
          <text x="97" y="166">RIP</text><text x="97" y="196">PROD</text>
        </g>
        <g className="db-ghost">
          <path fill={paper} d="M50 99Q23 99 18 71Q16 51 48 74C43-3 121-2 125 58Q162 25 159 55Q151 80 128 81L137 110L110 95L91 115L68 99L44 114Z"/>
          <path d="M71 44v10m28-12v10M79 74q6-19 15-2t-15 2Z"/>
        </g>
      </g>
    </>
  );
}

function Invoice() {
  return (
    <>
      <g className="cloud-bill">
        <path fill={paper} d="M25 56L29 219L43 209L58 222L79 212L92 221L107 211L126 225L148 213L149 57Z"/>
        <path strokeWidth="2.5" d="M43 108l88-1m-84 11 30-1m24 0 27-1m-81 15 29 1m25 0 27-1m-83 13h84m-76 50 66-1"/>
        <text x="88" y="182">$69,420</text>
      </g>
      <g className="cloud">
        <path fill={paper} d="M34 94C-12 100-4 37 34 49C26 3 90-5 104 28Q144 8 141 49C179 40 190 94 147 94Z"/>
        <text x="86" y="75">AWS</text>
        <path className="after-enter" d="M52 36l3 4m30-6-1 5m-24 5q12 8 17-2"/>
      </g>
      <text className="before-enter" x="87" y="157">free tier</text>
    </>
  );
}

function ForcePush() {
  return (
    <>
      <g className="branch-lines">
        <path d="M88 43v152M35 65v42q0 23 52 33m54-55v47q0 25-53 40"/>
        <g fill={paper}>
          {[ [88,43], [88,102], [88,186], [35,65], [35,107], [141,85], [141,132] ].map(([x,y]) =>
            <circle key={x + "-" + y} cx={x} cy={y} r="11" />)}
        </g>
      </g>
      <text x="88" y="229">main</text>
      <g className="press">
        <path fill={paper} d="M69-15L73 17H109L112-15M10 14L164 17L164 67L9 65Z"/>
        <text x="87" y="51">--force</text>
        <path strokeWidth="2.6" d="M18 54l16-31m-11 39 19-35m96 31 15-30m-7 33 14-23"/>
      </g>
      <path className="crunch" d="M29 169l-16-15m10 34-19 1m142-20 16-17m-13 31 22-4"/>
    </>
  );
}

export const disasters = [
  { lines: ["“remove .env from .gitignore?”", "our secrets are open source."], Art: Leak },
  { lines: ["“drop the production database?”", "the backup was in it."], Art: Drop },
  { lines: ["“try AWS for free?”", "that’s my fucking house."], Art: Invoice },
  { lines: ["“force push to main?”", "six months of work. one commit."], Art: ForcePush },
];

export function Disaster({ index }: { index: number }) {
  const { Art } = disasters[index];
  return (
    <g transform="translate(420 53) scale(.91)" strokeWidth="4.2">
      <g className="disaster">
        <Art />
      </g>
    </g>
  );
}
