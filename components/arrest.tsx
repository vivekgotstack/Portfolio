import "./arrest.css";

const paper = "var(--paper)";

function Cop({ partner = false }: { partner?: boolean }) {
  return (
    <g transform={partner ? "translate(641 20) scale(-1 .95)" : undefined}>
      <g className={partner ? "partner" : "officer"} strokeWidth="4.2" fill={paper}>
        <path d="M103 366L111 224Q165 187 219 229L248 379H99Z" fill="currentColor"/>
        <path d="M147 210L171 238L195 208L215 229L192 263L173 241L156 262L127 230Z"/>
        <path d="M165 249L179 247L189 298L173 313L161 299Z"/>
        <path d="M112 240l19-8m-23 16 24-9M129 271h24v13l-13 8-11-8Z" fill="none" stroke={paper} strokeWidth="2.8"/>
        <path d="M211 258l4 8 10 1-7 8 1 9-9-4-9 5 2-10-8-7 11-2Z"/>
        <path d="M108 127Q84 121 89 151Q90 172 109 174Q114 212 152 222Q207 236 226 197L230 171Q245 160 229 144L218 94L113 99Z" fill={partner ? "#8e8e8c" : "#777774"}/>
        <path d="M100 146l6 5m98 5 9 13-14 4m-85 5 9 7m-6 0 12 9m-7 0 13 10m7 4 9 4" strokeWidth="2.8" fill="none"/>
        <path d="M102 135L89 101L65 74Q71 58 107 55L169 40L237 61Q246 72 228 90L222 110Z" fill="currentColor"/>
        <path d="M97 104Q165 77 225 90L256 102Q227 121 158 114L102 129Z"/>
        <path d="M163 62l18-7 19 7q-1 16-18 23-19-6-19-23Z"/>
        <path d="M88 76l27-10m-22 15 12-4" stroke={paper} strokeWidth="2.5"/>
        {partner ? (
          <>
            <path d="M134 134l32 7q-27 17-32-7Zm57 5 30-10q-9 23-30 10Z"/>
            <path d="M159 139v4m54-9v4M133 125l36 10m19 0 28-14" strokeWidth="6"/>
            <path d="M164 185q29 7 57-5l-2 14q-24 16-55-9Z"/>
            <path d="M183 189l1 9m11-10 1 11m10-13 1 10" strokeWidth="2.4"/>
          </>
        ) : (
          <>
            <path fill="currentColor" d="M109 127l58 7 17 4 8-7 39-5q8 32-24 31-17-2-20-16l-8 3q-4 22-32 17-21-1-19-26Z"/>
            <path stroke={paper} d="M141 150l10-11m-4 14 11-13m45 8 10-12" strokeWidth="2.3"/>
            <path d="M152 196q12-29 38-18 17-13 40 8l-6 10q-21 0-34-10-14 17-38 10Z" fill="currentColor"/>
            <path d="M180 202l24 1" strokeWidth="3"/>
          </>
        )}
        <path d="M205 239Q253 216 278 235L280 268Q249 267 227 284" fill="currentColor"/>
        <path d="M252 232l-2 26m6-25-1 26" stroke={paper} strokeWidth="2"/>
        <path d="M261 233q7-18 20-6l12 9q12 11-3 12 4 11-8 10-6 10-17 0l-7-6Z"/>
        <path d="M290 247l-12-9m4 19-10-10" strokeWidth="3"/>
      </g>
    </g>
  );
}

export function Arrest() {
  return (
    <g className="arrest">
      <Cop />
      <Cop partner />
      <g className="cuffs" fill={paper} strokeWidth="4.2">
        <path d="M362 295Q369 345 334 326L329 282L355 277L355 309M274 300Q268 352 297 325L302 282L276 277L277 311"/>
        <path d="M276 274l-7-13q-1-19 13-11 11-8 20 4 9 10-4 26ZM331 280q-12-19 1-27 8-9 19-3 14-3 11 16l-8 10Z"/>
        <path d="M281 250l2 12m9-10v9m48-11-1 12m11-10-2 11" strokeWidth="3"/>
        <path d="M271 274l32 3-1 9-34-2ZM328 278l31-6 2 10-32 6Z" fill="currentColor"/>
        <path d="M303 281q10 15 25-1m-13 2 2 8M244 247l-16-20m12 34-20-4m161-13 17-21m-13 31 17-7" fill="none"/>
      </g>
    </g>
  );
}

export function PerpWalk() {
  return (
    <g className="waddle" fill={paper} strokeWidth="4">
      <g className="near-leg">
        <path d="M285 332q-15 18 5 39-24 4-21 20l39 1q-5-36 6-60Z"/>
        <path d="M282 374l9 5m-16-1 11 6" strokeWidth="2.5"/>
      </g>
      <g className="far-leg">
        <path d="M319 333q-1 13 19 39-24 2-22 19l40 1q1-17-4-29l-3-30Z"/>
        <path d="M326 375l10 5m-14 0 11 5" strokeWidth="2.5"/>
      </g>
      <path d="M264 319q55 12 98-1l-4 20-39 3-3-9-4 10-48 1Z" fill="currentColor"/>
      <path d="M335 258q49 3 40 51 6 8-7 16-18 3-14-16l6-7q-3-17-19-19"/>
      <path d="M357 313l8 1m-9 6 6-1M386 306l14-6m-13 19 16 5" strokeWidth="3"/>
    </g>
  );
}

export function Shock() {
  return (
    <g strokeWidth="3.6">
      <g className="caught">
        <path d="M258 148l23-14m22-3 29 9M260 166q10-24 23-3q-5 17-23 3ZM304 161q12-26 26-1q-9 20-26 1Z"/>
        <path d="M273 155v3m44-5v3" strokeWidth="6"/>
        <path fill="currentColor" d="M268 212q17-39 44-13l4 15q-23-10-48-2Z"/>
        <path d="M357 148q-19 27-4 27q16 0 4-27Z"/>
      </g>
      <g className="shell-shock">
        <path d="M258 132l23 7m21 0 27-11M267 146c-30-1-29 44 3 43 29-1 28-43-3-43ZM321 142c-32 0-29 48 3 45 29-1 26-45-3-45Z"/>
        <path d="M262 168v1m52-3v1" strokeWidth="5"/>
        <path d="M264 196l12-1m39-2 15-1m-52 24 8-4 6 5 7-6 10 4m-24 9h12M272 116l20 6m-7-8 14 5m41 72-6 5m12-5-8 9" strokeWidth="2.6"/>
        <path className="single-tear" d="M334 185q-16 24-2 23q11-2 2-23Z" fill={paper}/>
      </g>
    </g>
  );
}

export function Blackout() {
  return (
    <g className="blackout">
      <path fill="currentColor" d="M38 48L536 20L512 40L579 31L568 346L589 340L566 407L42 418L56 398L20 404L35 243L19 259Z"/>
      <path strokeWidth="3" d="M72 35L401 16M26 72L18 208M579 70L571 299M344 425L577 414"/>
      <g className="curtain" stroke={paper} fill="none" strokeWidth="4">
        <path d="M302 46v74m-14 2h29l-2 15-24 1Z"/>
        <path d="M258 172l136-14 10 146-134 14Z" fill={paper} transform="translate(-32)"/>
        <path d="M251 169l49-35 48 27m-166 49 26 5m-32 33 31-13m182-29 29-14m-24 39 21 8"/>
        <g fontFamily="var(--marker)" fontSize="32" textAnchor="middle" fill="currentColor" stroke="none" transform="rotate(-6 300 240)">
          <text x="300" y="212">DO NOT</text><text x="300" y="250">DISTURB</text>
          <text x="300" y="290" fontFamily="var(--pencil)" fontSize="24">official business</text>
        </g>
      </g>
    </g>
  );
}
