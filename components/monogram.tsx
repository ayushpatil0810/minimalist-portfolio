export function Monogram({ width = 52, ink = "currentColor" }: { width?: number; ink?: string }) {
  return (
    <svg width={width} height={width * 46 / 64} viewBox="0 0 64 46" fill="none" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 36C12 24 24 8 29 6C32 5 22 28 22 35C22 39 27 33 34 25M5 28Q19 23 32 22" />
        <path d="M44 12Q38 23 31 40M31 18C47 1 68 2 58 14C54 19 43 24 36 25" />
      </g>
      <circle cx="51" cy="32" r="2.8" fill="#2667ff" />
    </svg>
  );
}
