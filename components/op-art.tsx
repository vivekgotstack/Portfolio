import "./op-art.css";

// All faces share this outline. The eye line is y=168, the chin is y=247.
export function OpHead() {
  return (
    <g strokeWidth="5.4" fill="var(--paper)">
      <path className="op-skull" d="M320 98C289 99 247 131 246 169Q244 225 271 236Q281 245 314 247C357 249 401 238 397 190Q396 163 382 138Q365 95 320 98Z" />
      <path className="op-tuft" d="M324 99Q322 56 329 57L331 99Z" fill="currentColor"/>
      <path d="M267 234l9 4 6 1m-35-82-2 18m134-43 6 13" strokeWidth="2.6"/>
    </g>
  );
}

export function ShirtMark() {
  return <path d="M309 276Q313 266 317 278Q320 321 315 323Q306 328 309 276Z" strokeWidth="2.5" fill="currentColor"/>;
}

export function OpSmile() {
  return (
    <g strokeWidth="5.6">
      <path className="blink" d="M298 162l.3 1M322 163v1" />
      <path d="M283 209Q295 214 314 212Q333 211 335 201" fill="none"/>
    </g>
  );
}
