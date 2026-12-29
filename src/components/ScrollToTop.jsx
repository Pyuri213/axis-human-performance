import { useState, useEffect } from "react";
import useMacbookStore from "../store";
import { IconArrowUp } from "./AxisIcons";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { isDiagnosisModalOpen } = useMacbookStore();

  useEffect(() => {
    const handleScroll = () => {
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
      if (docHeight > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
        );
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement?.scrollTo?.({ top: 0, behavior: "smooth" });
    document.body?.scrollTo?.({ top: 0, behavior: "smooth" });
  };

  const isShown = visible && !isDiagnosisModalOpen;
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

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
      className={`right-4 sm:right-6 z-[90] w-11 h-11 sm:w-12 sm:h-12 rounded-full axis-glass border border-[var(--border-gold)] text-[var(--gold-primary)] lg:hover:bg-[var(--cta-bg)] lg:hover:text-[var(--cta-text)] active:scale-90 shadow-xl transition-all duration-300 cursor-pointer flex items-center justify-center touch-manipulation ${
        isShown
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-90 pointer-events-none"
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="opacity-20"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-150"
        />
      </svg>

      <IconArrowUp className="w-4 h-4 relative z-10" />
    </button>
  );
};

export default ScrollToTop;
