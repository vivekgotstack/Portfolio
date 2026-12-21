import { sourceMark } from "@/lib/portfolio";
export type SketchId = "news" | "fashion" | "vault" | "reply";

function News() {
  return (
    <>
      <g className="reader">
        <path d="M236 47Q224 14 249 11M238 46Q245 23 263 30" />
        <path d="M173 112Q160 32 233 38C309 35 302 109 291 117" />
        <path d="M193 73L215 78M242 78L262 71" />
        <path className="blink" d="M207 87v2M248 86v3" strokeWidth="6" />
      </g>
      <g className="newspaper">
        <path fill="var(--paper)" d="M86 94L228 110L375 92L353 218L230 237L107 217Z"/>
        <path d="M229 111L231 236M99 107L214 120M245 172L352 157M246 183L337 171M248 194L344 182M250 206L316 198" strokeWidth="2.5"/>
        <g transform="rotate(7 155 154)">
          <text x="158" y="153" fontSize="43">NEWS</text>
          <path d="M110 161H210M114 175H144M115 186L153 185M120 197L148 196M122 208H142" strokeWidth="3" />
          <path d="M162 170L204 169L205 209L163 210ZM164 202L181 181L189 194L195 188L205 204" strokeWidth="2.4"/>
        </g>
        <g transform="rotate(-7 298 130)">
          <text x="300" y="132" fontSize="25">CSS fixed.</text>
          <text x="300" y="155" fontSize="22">6 dead.</text>
        </g>
        <path fill="var(--paper)" d="M92 141Q69 147 88 173Q114 178 115 154Q114 142 92 141M364 139Q392 132 382 167Q369 175 352 157Q343 145 364 139Z"/>
      </g>
      <path className="emphasis" d="M123 69l-23-16m33-1-7-21m197 36 26-18m-32-1 12-19" />
    </>
  );
}

function Fashion() {
  return (
    <>
      <path d="M151 219L284 221M167 228L248 226M197 159L176 216L156 215M225 159L248 220L267 219" />
      <path d="M188 97Q172 114 181 162L236 164Q242 119 228 94M181 107L132 155L103 138M232 103L278 132L310 79" />
      <path fill="currentColor" d="M160 129L262 123L264 164L161 169Z" />
      <text x="212" y="154" fontSize="22" fill="white" transform="rotate(-4 212 154)">REDACTED</text>
      <g className="reader">
        <path fill="var(--paper)" d="M214 28C158 20 151 108 209 104Q254 109 252 65Q248 32 214 28Z" />
        <path d="M222 28Q221 11 241 12M225 28L243 22M192 87L225 84" />
        <path className="blink" strokeWidth="6" d="M199 65v1M228 62v1" />
      </g>
      <g className="shirt">
        <path fill="var(--paper)" d="M305 86L278 95L285 116L299 110L304 164L365 153L350 97L366 104L373 82L336 76Q327 100 305 86Z" />
        <path d="M310 112L322 131M321 109L311 134M331 109L336 129L346 127M305 158L360 149" strokeWidth="3" />
      </g>
      <text x="97" y="72" fontSize="26" transform="rotate(-9 97 72)">...shit.</text>
      <path className="emphasis" d="M74 95L105 90M351 54l19-23M368 61l22-8" strokeWidth="3" />
    </>
  );
}

function Vault() {
  return (
    <>
      <path d="M116 207L84 219M112 220L362 217M221 229l90-2" strokeWidth="2.5" />
      <path d="M122 61L252 53L311 78L308 194L270 217L119 209ZM258 61L267 212M135 77L239 72L247 197L134 194Z" />
      <path d="M265 83L309 78M275 99L294 96M277 106L295 102M277 114L296 109M274 205L304 184M285 206L304 191M130 112h12M131 157h13" strokeWidth="2.8" />
      <g className="safe-lock">
        <path d="M187 95C136 100 143 175 195 172C242 170 234 90 187 95ZM186 122Q167 125 178 145Q198 157 201 133Q200 119 186 122Z"/>
        <path d="M185 120L181 98M176 141L156 151M196 146L212 164M200 128L222 116" />
      </g>
      <g className="guilty">
        <path fill="var(--paper)" d="M218 32Q224 17 298 18L350 22Q379 24 377 62Q378 99 314 92L282 109L287 92Q220 98 217 73Z" />
        <text x="299" y="65" fontSize="29">delete that.</text>
        <path d="M387 35L409 21M389 52L418 57"/>
      </g>
      <path className="emphasis" d="M92 146L71 157M93 134L66 129M94 119L80 104" />
    </>
  );
}

function Reply() {
  return (
    <>
      <g className="mail-wing">
        <path d="M164 140Q101 70 64 94Q62 108 103 121Q55 111 59 129Q61 143 107 144Q61 148 76 162Q85 172 144 163" />
        <path d="M106 108L140 140M95 132L128 146" strokeWidth="2.2" />
      </g>
      <g className="mail-wing right">
        <path d="M293 132Q332 61 396 71Q401 85 362 100Q410 86 403 108Q404 118 356 126Q389 127 387 139Q379 156 314 150" />
        <path d="M370 86L327 117M373 108L342 121" strokeWidth="2.2" />
      </g>
      <path fill="var(--paper)" d="M127 108L317 89L329 191Q266 206 144 212L127 108Z"/>
      <path d="M128 110L234 159L316 91M148 208L202 147M267 139L326 190M174 218L325 198" />
      <g className="guilty">
        <text x="222" y="57" fontSize="32" transform="rotate(-6 222 57)">as per my last threat</text>
        <path d="M222 72l6 15M212 83L206 72M239 85l4-12" strokeWidth="3" />
      </g>
    </>
  );
}

const drawings = { news: News, fashion: Fashion, vault: Vault, reply: Reply };

export function ProjectSketch({ id }: { id: SketchId }) {
  const Drawing = drawings[id];
  return (
    <svg data-source={sourceMark} aria-hidden="true" className="ink work-art" viewBox="0 0 460 250" strokeWidth="4.3" textAnchor="middle" fontWeight="700">
      <Drawing />
    </svg>
  );
}
