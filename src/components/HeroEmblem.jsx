import { useId, useRef } from "react";
import gsap from "gsap";

const HeroEmblem = () => {
  const gradId = useId();
  const wrapperRef = useRef(null);
  const orbitalRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!orbitalRef.current || window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(orbitalRef.current, {
      rotateY: relX * 16,
      rotateX: -relY * 16,
      x: relX * 14,
      y: relY * 10,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!orbitalRef.current) return;
    gsap.to(orbitalRef.current, {
      rotateY: 0,
      rotateX: 0,
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center py-6 sm:py-8 lg:py-10 min-h-[300px] sm:min-h-[380px] lg:min-h-[430px]"
      style={{ perspective: "1000px" }}
      aria-label="Logo orbital AXIS Human Performance Diagnostic System"
    >
      {/* Ambient Radial Bronze Glow — Theme-Aware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full blur-[90px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, var(--gold-primary) 0%, transparent 70%)",
        }}
      />

      {/* Interactive 3D Orbital Assembly */}
      <div
        ref={orbitalRef}
        className="relative flex items-center justify-center w-full max-w-[380px] aspect-square"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Outer Rotating Orbital Ring with 2 Nodes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[88%] h-[88%] rounded-full border animate-orbit-slow flex items-center justify-between"
          style={{
            borderColor:
              "color-mix(in srgb, var(--gold-primary) 24%, transparent)",
          }}
        >
          <span
            className="w-2.5 h-2.5 rounded-full -ml-[5px]"
            style={{
              backgroundColor: "var(--gold-primary)",
              boxShadow: "0 0 14px var(--gold-primary)",
            }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full -mr-[3px] opacity-70"
            style={{ backgroundColor: "var(--gold-primary)" }}
          />
        </div>

        {/* Inner Counter-Rotating Dashed Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[69%] h-[69%] rounded-full border border-dashed animate-orbit-reverse"
          style={{
            borderColor:
              "color-mix(in srgb, var(--gold-primary) 30%, transparent)",
          }}
        />

        {/* Official AXIS Full Vector Logo Lockup — Automatically Adapts to Light & Dark Themes */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 560"
          fill="none"
          className="relative z-10 w-[78%] sm:w-[82%] h-auto select-none"
          style={{
            filter:
              "drop-shadow(0 12px 24px color-mix(in srgb, var(--text-primary) 12%, transparent))",
          }}
          role="img"
          aria-label="AXIS Human Performance Diagnostic System"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "var(--gold-light)" }} />
              <stop offset="48%" style={{ stopColor: "var(--gold-primary)" }} />
              <stop offset="100%" style={{ stopColor: "var(--gold-dark)" }} />
            </linearGradient>
          </defs>

          {/* Top Monogram Symbol */}
          <g transform="translate(200, 10)">
            <path
              d="M200 12 L108 228 L144 228 L200 92 L256 228 L292 228 Z"
              fill={`url(#${gradId})`}
            />
            <rect
              x="48"
              y="148"
              width="134"
              height="5.5"
              rx="2.75"
              fill={`url(#${gradId})`}
            />
            <rect
              x="218"
              y="148"
              width="134"
              height="5.5"
              rx="2.75"
              fill={`url(#${gradId})`}
            />
            <circle cx="44" cy="150.75" r="10" fill={`url(#${gradId})`} />
            <circle cx="356" cy="150.75" r="10" fill={`url(#${gradId})`} />
            <circle
              cx="200"
              cy="150.75"
              r="14.5"
              stroke={`url(#${gradId})`}
              strokeWidth="5.5"
              fill="none"
            />
          </g>

          {/* Wordmark: Λ X I S */}
          <g transform="translate(0, 20)">
            <path
              d="M148 258 L82 396 L104 396 L148 300 L192 396 L214 396 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M392 262 L414 262 L308 396 L286 396 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M286 262 L308 262 L344 308 L333 322 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M356 326 L367 312 L414 396 L392 396 Z"
              fill={`url(#${gradId})`}
            />
            <rect x="502" y="262" width="20" height="134" fill={`url(#${gradId})`} />
            <path
              d="M674 260 C635 260 612 276 612 298 C612 322 638 331 668 336 C694 341 710 347 710 361 C710 376 691 384 664 384 C638 384 619 376 608 368 L598 384 C612 394 636 401 664 401 C706 401 731 384 731 359 C731 334 705 324 673 319 C646 314 632 308 632 295 C632 282 648 276 673 276 C694 276 710 282 720 288 L729 272 C716 264 696 260 674 260 Z"
              fill={`url(#${gradId})`}
            />
          </g>

          {/* Divider Line */}
          <rect
            x="76"
            y="446"
            width="648"
            height="2.5"
            fill={`url(#${gradId})`}
            opacity="0.85"
          />

          {/* Subtitles */}
          <text
            x="400"
            y="485"
            textAnchor="middle"
            style={{ fill: "var(--text-primary)" }}
            fontFamily="SemiBold, -apple-system, BlinkMacSystemFont, sans-serif"
            fontSize="21"
            fontWeight="600"
            letterSpacing="14"
            opacity="0.88"
          >
            HUMAN PERFORMANCE
          </text>
          <text
            x="400"
            y="526"
            textAnchor="middle"
            style={{ fill: "var(--text-secondary)" }}
            fontFamily="Regular, -apple-system, BlinkMacSystemFont, sans-serif"
            fontSize="25"
            fontWeight="400"
            letterSpacing="16"
          >
            DIAGNOSTIC SYSTEM
          </text>
        </svg>
      </div>
    </div>
  );
};

export default HeroEmblem;
