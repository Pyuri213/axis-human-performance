import { useState, useEffect } from "react";

const railSections = [
  { id: "hero", num: "01", label: "Início" },
  { id: "sistema", num: "02", label: "Sistema" },
  { id: "estrategia", num: "03", label: "Estratégia" },
  { id: "faq", num: "04", label: "FAQ" },
  { id: "footer", num: "05", label: "Contato" },
];

const SectionRail = () => {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    railSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="Índice de seções"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {railSections.map(({ id, num, label }) => {
        const isActive = activeId === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollTo(id)}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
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
