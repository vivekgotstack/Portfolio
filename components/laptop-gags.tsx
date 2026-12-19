import "./laptop-gags.css";

// These drawings share the desk's 600 × 480 coordinate system.
export function LaptopGags() {
  return (
    <>
      <g className="cloud-bill" strokeWidth="4" fill="var(--paper)">
        <path d="M160 273L267 268L290 355L185 363Z" stroke="none" />
        <path d="M183 282l24 13m28-2 23-16m-61 21 1 2m42-3v2" />
        <path fill="currentColor" d="M180 334Q216 289 261 323Q271 353 229 353Q186 353 180 334Z" />
        <g className="bill-roll">
          <path d="M187 332L254 329Q249 368 201 364L59 342L48 267L171 272Q171 356 187 332Z" />
          <path d="M103 324L188 336M185 344Q165 343 163 301M241 340Q236 358 209 359" fill="none" strokeWidth="2.2"/>
          <g transform="rotate(-6 100 250)">
            <path d="M29 137L41 144L52 134L63 141L80 132L94 142L108 134L122 144L136 133L151 141L168 133L184 211L170 222L185 230L192 330L41 331L29 235L42 227L30 215Z" />
            <path d="M32 215L184 211M45 227L170 222M53 269L173 267" strokeDasharray="6 7" strokeWidth="2.3" />
            <g fill="currentColor" stroke="none" textAnchor="middle" fontFamily="var(--pencil)" fontWeight="700">
              <text x="103" y="173" fontSize="30">Cloud bill</text>
              <text x="105" y="206" fontSize="37">$0.01</text>
              <text x="107" y="255" fontSize="26">Service fee</text>
              <text x="114" y="307" fontSize="34">2 kidneys</text>
            </g>
          </g>
        </g>
        <path className="bill-sweat" d="M395 139Q422 96 429 112Q434 124 395 139ZM411 161Q452 132 451 151Q454 164 411 161ZM412 184Q458 178 446 196Q439 202 412 184Z" strokeWidth="3.3" />
      </g>

      <g className="power-surge">
        <g className="live-wire" strokeWidth="4.5">
          <path fill="var(--paper)" d="M188 251L149 185L190 197L161 128L260 227L207 215L236 250Z" />
          <path d="M126 213L97 198L104 229L63 213M210 150L204 116L219 122L218 87M407 126L425 102L430 120L449 91M415 178L449 152L444 179L489 162M402 216L441 228L431 239L469 253" />
          <path d="M157 235L124 224M161 161L134 139M115 173L132 184M406 91L415 73M453 203L475 208M400 251L421 267" strokeWidth="2.5" />
        </g>
        <g className="xray">
          <g fill="currentColor">
            <path d="M285 229Q272 250 268 300L287 371L359 376Q374 262 344 226Z" />
            <path d="M325 98C280 93 256 117 247 151Q235 199 258 225Q272 244 311 247C353 251 389 238 397 191Q403 151 384 126Q365 97 318 98Z" />
          </g>
          <path fill="white" d="M284 197C246 186 255 112 318 112C389 111 409 185 353 198L346 220L285 224Z" />
          <path fill="currentColor" d="M280 152C256 158 265 187 286 179C306 174 302 148 280 152ZM333 147C310 154 315 186 339 179C365 173 357 141 333 147ZM306 181L300 195L313 194Z" strokeWidth="2"/>
          <path d="M282 206L352 202M298 203v17M313 205v16M329 203v16" strokeWidth="3.5" />
          <g stroke="white" strokeWidth="6">
            <path d="M319 228L315 326M292 267Q317 246 341 264M290 283Q316 264 337 279M295 298Q316 282 330 292M301 311Q313 300 326 305"/>
            <path d="M349 284L349 325M346 339L307 350M340 332L303 342" />
            <path d="M345 278L351 275M344 326L354 323M344 335L348 343" />
          </g>
        </g>
      </g>
    </>
  );
}
