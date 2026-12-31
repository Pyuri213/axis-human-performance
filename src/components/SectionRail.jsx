import { useState, useEffect, useRef } from "react";

const railSections = [
  { id: "hero", num: "01", label: "Início" },
  { id: "sistema", num: "02", label: "Sistema" },
  { id: "estrategia", num: "03", label: "Estratégia" },
  { id: "faq", num: "04", label: "FAQ" },
  { id: "footer", num: "05", label: "Contato" },
];

const SectionRail = () => {
  const [activeId, setActiveId] = useState("hero");
  const progressRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Keep "footer" active when scrolled to the bottom of the page
        const doc = document.documentElement;
        if (window.scrollY + window.innerHeight >= doc.scrollHeight - 32) {
          setActiveId("footer");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    railSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      const el = progressRef.current;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const rawRatio = window.scrollY / maxScroll;
      const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 32;
      const ratio = atBottom ? 1 : Math.max(0, Math.min(1, rawRatio));

      if (el) {
        el.style.transform = `scaleY(${ratio})`;
      }
      if (atBottom) {
        setActiveId("footer");
      } else if (window.scrollY < 48) {
        setActiveId("hero");
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="Índice de seções"
      className="hidden min-[1680px]:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {/* Continuous scroll-linked vertical bronze progress rail aligned tick 01 -> 05 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3px] top-2.5 bottom-2.5 w-[1.5px] bg-[var(--border-hairline)] overflow-hidden"
      >
        <div
          ref={progressRef}
          className="w-full h-full bg-[var(--gold-primary)] origin-top will-change-transform"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {railSections.map(({ id, num, label }) => {
        const isActive = activeId === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollTo(id)}
            className="group relative z-10 flex items-center gap-2.5 cursor-pointer py-0.5"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={`text-[10px] tracking-[0.16em] uppercase transition-all duration-200 ${
                isActive
                  ? "opacity-100 axis-accent font-semibold"
                  : "opacity-0 group-hover:opacity-100 axis-text-muted"
              }`}
            >
              {label}
            </span>
            <span
              className={`text-[10px] tabular-nums transition-colors ${
                isActive
                  ? "axis-accent font-semibold"
                  : "axis-text-muted group-hover:text-[var(--text-primary)]"
              }`}
            >
              {num}
            </span>
            <span
              className={`h-[1.5px] transition-all duration-300 ${
                isActive
                  ? "w-5 bg-[var(--gold-primary)]"
                  : "w-2 bg-[var(--border-hairline)] group-hover:w-3.5 group-hover:bg-[var(--text-muted)]"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};

export default SectionRail;
