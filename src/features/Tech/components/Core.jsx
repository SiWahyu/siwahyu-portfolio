export default function Core({ coreRef, ringRef, className = "", style }) {
  return (
    <div
      ref={coreRef}
      className={`tn-core ${className}`.trim()}
      style={style}
      aria-hidden="true"
    >
      <span className="tn-core__halo" />
      <span className="tn-core__ripple" />
      <span className="tn-core__ripple tn-core__ripple--late" />
      <span ref={ringRef} className="tn-core__ring tn-core__ring--outer">
        <span className="tn-core__orbit" />
      </span>
      <span className="tn-core__ring tn-core__ring--inner" />
      <span className="tn-core__body">
        <svg
          className="tn-core__mark"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M17.5 15 9 24l8.5 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30.5 15 39 24l-8.5 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 11.5 20.5 36.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
