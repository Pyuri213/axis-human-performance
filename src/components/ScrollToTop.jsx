import { useState, useEffect, useRef } from "react";
import useAxisStore from "../store";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const progressCircleRef = useRef(null);
  const { isDiagnosisModalOpen } = useAxisStore();

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;

      const docHeight =
        Math.max(
          document.body.scrollHeight,
          document.documentElement.scrollHeight
        ) - window.innerHeight;

      setVisible(scrollTop > 320);

      if (docHeight > 0 && progressCircleRef.current) {
        const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;
        progressCircleRef.current.style.strokeDashoffset = `${offset}`;
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement?.scrollTo?.({ top: 0, behavior: "smooth" });
    document.body?.scrollTo?.({ top: 0, behavior: "smooth" });
  };

  const isShown = visible && !isDiagnosisModalOpen;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Voltar ao topo da página"
      title="Voltar ao topo"
      style={{
        position: "fixed",
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
      }}
      className={`right-4 sm:right-6 z-[90] w-12 h-12 sm:w-13 sm:h-13 rounded-full axis-glass border border-[#cfaf82]/45 text-[#cfaf82] lg:hover:bg-gold-gradient lg:hover:text-black active:scale-90 shadow-2xl transition-[transform,opacity,background-color,color,border-color] duration-300 cursor-pointer group flex items-center justify-center touch-manipulation ${
        isShown
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-90 pointer-events-none"
      }`}
    >
      {/* Circular Progress Ring */}
      <svg
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="opacity-15"
        />
        <circle
          ref={progressCircleRef}
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
          strokeLinecap="round"
        />
      </svg>

      {/* Up Arrow Icon */}
      <svg
        className="w-5 h-5 relative z-10 lg:group-hover:-translate-y-0.5 transition-transform duration-200"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.4}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 15.75l7.5-7.5 7.5 7.5"
        />
      </svg>
    </button>
  );
};

export default ScrollToTop;
