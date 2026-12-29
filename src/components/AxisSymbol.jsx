import { useId } from "react";

const AxisSymbol = ({ className = "w-8 h-8" }) => {
  const gradId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "var(--gold-light)" }} />
          <stop offset="50%" style={{ stopColor: "var(--gold-primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--gold-dark)" }} />
        </linearGradient>
      </defs>

      <path
        d="M200 18 L112 225 L146 225 L200 94 L254 225 L288 225 Z"
        fill={`url(#${gradId})`}
      />
      <rect
        x="58"
        y="149"
        width="124"
        height="6"
        rx="3"
        fill={`url(#${gradId})`}
      />
      <rect
        x="218"
        y="149"
        width="124"
        height="6"
        rx="3"
        fill={`url(#${gradId})`}
      />
      <circle cx="54" cy="152" r="10" fill={`url(#${gradId})`} />
      <circle cx="346" cy="152" r="10" fill={`url(#${gradId})`} />
      <circle
        cx="200"
        cy="152"
        r="14"
        stroke={`url(#${gradId})`}
        strokeWidth="5.5"
        fill="none"
      />
    </svg>
  );
};

export default AxisSymbol;
