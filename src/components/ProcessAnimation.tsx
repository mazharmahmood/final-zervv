export function ProcessAnimation() {
  return (
    <svg
      viewBox="0 0 280 64"
      className="w-full max-w-[280px] overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <path d="M16 32h248" className="process-flow-path" />
      {[16, 99, 181, 264].map((x) => (
        <g key={x} className="process-node">
          <circle cx={x} cy="32" r="11" fill="#171c1b" stroke="#1fe607" strokeWidth="2" />
          <circle cx={x} cy="32" r="3" fill="#1fe607" />
        </g>
      ))}
    </svg>
  );
}
