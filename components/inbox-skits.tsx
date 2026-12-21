import { sourceMark } from "@/lib/portfolio";
import "./inbox-skits.css";

type Skit = { gag: string };

export function InboxFace({ gag }: Skit) {
  if (gag === "receipt") return (
    <g strokeWidth="4">
      <g className="inbox-before">
        <path d="M255 154q10-12 26-9m21 0q14-7 27 5M264 196Q290 216 324 194Q292 235 264 196Z"/>
        <path d="M266 169v4m44-5v4" strokeWidth="7"/>
      </g>
      <g className="inbox-after">
        <g className="offer-shock">
          <path d="M252 135l22-9m26-2 23 1M270 149c-29-2-31 48 2 46 34-2 25-48-2-46Z"/>
          <path d="M266 175v2" strokeWidth="7"/>
          <g className="offer-twitch">
            <path d="M324 139c-44-4-39 60-2 58 41-1 40-58 2-58Z"/>
            <path d="M311 174v2" strokeWidth="8"/>
          </g>
          <path d="M277 219q12-22 29-6q-10 15-29 6Z" fill="currentColor"/>
        </g>
        <g className="offer-defeat">
          <path d="M251 172l32 2m17-3 34 1M254 174q15 27 27 0M303 172q14 28 28 1M270 215q22-8 48-2"/>
          <path d="M265 176v3m49-5v4" strokeWidth="7"/>
          <path d="M258 193l13 2m38-2 16-1m-42 28 15-1m-34-61 7-1m32 1 11 1" strokeWidth="2.6"/>
        </g>
      </g>
    </g>
  );
  if (gag !== "call") return null;
  return (
    <g strokeWidth="4.5">
      <g className="inbox-before">
        <path d="M254 143l28 17-29 3m77-24-30 22 33 2M258 133l19 8m26-2 18-10"/>
        <g className="call-yell">
          <path fill="currentColor" d="M243 184Q268 174 310 177Q347 180 326 228Q276 228 240 215Z"/>
          <path fill="var(--paper)" d="M245 185Q302 171 322 183L316 192Q283 184 245 196ZM252 217Q267 190 306 225Z" />
          <path d="M269 181v8m23-11-1 10m-15 21 7 7" strokeWidth="2.8"/>
        </g>
        <path d="M336 184l7 6m-10 13 10 6m-6 0 5 6" strokeWidth="3"/>
      </g>
      <g className="inbox-after">
        <path d="M254 150q14-9 27-5m21-1q17-8 31 1M255 165q20-21 30 0q-11 18-30 0Zm43-2q18-20 33-4q-9 20-33 4Z"/>
        <path d="M265 167v2m42-6v2" strokeWidth="6"/>
        <g className="call-pucker">
          <path d="M250 194Q277 211 288 208Q309 207 328 192M281 205l6 4-5 4m13-8-7 4 5 6"/>
          <path d="M261 213l6 3m42-4 6-3m-30 14 10-1" strokeWidth="2"/>
        </g>
        <path className="call-sweat" d="M351 125Q336 153 352 155Q368 151 351 125Z" fill="var(--paper)" strokeWidth="3"/>
      </g>
    </g>
  );
}

function Printout() {
  return (
    <g className="printout" strokeWidth="4" fill="var(--paper)">
      <path d="M148 274L269 272" strokeWidth="7"/>
      <g className="paper-feed">
        <path d="M156 272L144 155L218 147Q241 145 246 174L262 272Z"/>
        <path d="M38 179Q34 153 58 152L220 147Q192 153 195 185L205 259L48 264Z" />
        <svg data-source={sourceMark} x="53" y="164" width="135" height="86" overflow="hidden">
          <g className="line-items">
            {[0, 1, 2].map((row) => (
              <path key={row} transform={"translate(0 " + row * 84 + ")"}
                d="M3 9L84 7m23 1h22M4 31l47-2m54-1h24M3 49h65m37-1 27-1M5 68l55 2m47-3 24 1" />
            ))}
          </g>
        </svg>
        <path d="M48 263L74 279L232 275L205 259Z" />
        <g className="offer-slip">
          <path d="M74 279L232 275L261 373L246 369L233 379L219 371L202 381L188 373L176 382L154 374L142 381L136 368L139 333L91 331Z" />
          <path d="M91 330L140 333L137 370Z" />
          <text x="128" y="316" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="var(--pencil)" fontSize="26" fontWeight="700">OFFER</text>
          {/* Draw the rupee in ink too, independently of the local font's glyph set. */}
          <path d="M163 299l35-1M163 310l34-1M165 299q32-1 16 22l-13 2 26 30M217 296c-20 0-9 57 7 54s7-56-7-54Z" fill="none" strokeWidth="6"/>
        </g>
      </g>
    </g>
  );
}

function HotMic() {
  return (
    <g className="hot-mic" strokeWidth="4">
      <path fill="var(--paper)" d="M158 276L267 271L290 349L181 361Z" stroke="none" />
      <g transform="rotate(-6 217 310)">
        <path fill="currentColor" d="M180 299Q177 290 188 290L229 291L231 302L255 289L257 333L231 323L230 334L181 336Z"/>
        <path d="M204 305C193 303 193 322 204 322Q215 322 213 312Q212 304 204 305Z" stroke="var(--paper)"/>
      </g>
      <path className="inbox-before" d="M235 179L192 160M226 195L199 196M235 215L191 226" />
      <g className="call-indicator">
        <path fill="var(--paper)" d="M79 193Q76 131 132 134Q180 135 182 180Q185 208 161 222L173 244L143 231Q88 249 79 193Z"/>
        <path d="M122 158Q134 145 142 161L141 182Q131 199 121 181Z" fill="currentColor"/>
        <path d="M110 178Q109 200 134 200Q155 198 154 176M133 201L133 214M118 214H145"/>
        <path className="inbox-before" d="M97 154L163 219" stroke="var(--paper)" strokeWidth="12"/>
        <path className="inbox-before" d="M97 154L163 219" strokeWidth="6"/>
        <g className="inbox-after">
          <path className="broadcast" d="M64 161q-18 18-4 43m-12-57q-26 33-5 66M200 161q14 16 3 37m11-48q24 27 7 57"/>
        </g>
      </g>
    </g>
  );
}

export function InboxProps({ gag }: Skit) {
  if (gag === "receipt") return <Printout />;
  if (gag === "call") return <HotMic />;
  return null;
}
