import clsx from "clsx";
import useMacbookStore from "../store";
import Pillars from "./Pillars";
import Methodology from "./Methodology";
import BeforeAfter from "./BeforeAfter";

const strategyTabs = [
  { id: "pilares", label: "Os 3 Pilares" },
  { id: "metodo", label: "Metodologia (6 Etapas)" },
  { id: "comparativo", label: "Antes & Depois" },
];

const StrategyHub = () => {
  const { activeStrategyTab, setActiveStrategyTab } = useMacbookStore();

  return (
    <section
      id="estrategia"
      className="py-14 sm:py-20 lg:py-24 axis-hairline-t scroll-mt-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Compact Header + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-7 sm:mb-9">
          <div className="max-w-xl">
            <p className="axis-eyebrow mb-2.5">Estratégia & Execução</p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.1] axis-text-main">
              Pessoas, processos e{" "}
              <span className="font-editorial italic font-normal text-gold-gradient">
                método real.
              </span>
            </h2>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-full axis-elevated overflow-x-auto no-scrollbar self-start lg:self-auto max-w-full"
            role="tablist"
            aria-label="Estratégia e Metodologia AXIS"
          >
            {strategyTabs.map((tab) => {
              const isActive = activeStrategyTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStrategyTab(tab.id)}
                  className={clsx(
                    "min-h-[40px] px-4 sm:px-5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0",
                    isActive
                      ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                      : "axis-text-sub hover:text-[var(--text-primary)]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Panel */}
        <div key={activeStrategyTab} className="animate-soft-reveal">
          {activeStrategyTab === "pilares" && <Pillars />}
          {activeStrategyTab === "metodo" && <Methodology />}
          {activeStrategyTab === "comparativo" && <BeforeAfter />}
        </div>
      </div>
    </section>
  );
};

export default StrategyHub;
