/**
 * Decorative topographic contour lines: 8 smooth paths in --fg plus 5 in
 * --crimson, sliced to fill whatever box it is dropped into.
 */
export function Topo({ opacity = 0.07 }: { opacity?: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}
      aria-hidden="true"
      focusable="false"
    >
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M-50 ${180 + i * 75} Q200 ${120 + i * 70} 400 ${190 + i * 72} T800 ${
            150 + i * 74
          } T1250 ${200 + i * 70}`}
          fill="none"
          stroke="var(--fg)"
          strokeWidth="0.7"
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={`b${i}`}
          d={`M-50 ${140 + i * 130} Q300 ${90 + i * 125} 600 ${170 + i * 128} T1250 ${
            130 + i * 126
          }`}
          fill="none"
          stroke="var(--crimson)"
          strokeWidth="0.5"
          opacity="0.6"
        />
      ))}
    </svg>
  );
}
