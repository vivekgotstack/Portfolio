export function BrandMark() {
  return (
    <span className="wordmark" aria-hidden="true">
      <svg className="ink" viewBox="0 0 60 64" strokeWidth="3.4">
        <path d="M31 16Q19 4 27 4Q33 4 32 15Q40 1 44 6Q46 10 35 16" />
        <path d="M32 15C18 13 11 21 10 31Q7 43 14 51Q19 60 36 57C53 55 55 42 52 32Q50 15 30 15" />
        <g className="blink" fill="currentColor">
          <path d="M21 31l.1 2m13-3v2" strokeWidth="4.5" />
        </g>
        <path d="M18 43l15 1 7-4M39 39l2 2" />
      </svg>
      vivek<span>.</span>
    </span>
  );
}
