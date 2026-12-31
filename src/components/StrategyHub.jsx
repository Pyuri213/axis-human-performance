import { useRef, useState, useEffect, useCallback } from "react";
import clsx from "clsx";
import useAxisStore from "../store";
import { icpNiches, marketPains, packagesData } from "../constants";
import Pillars from "./Pillars";
import Methodology from "./Methodology";
import BeforeAfter from "./BeforeAfter";
import { IconArrowRight, IconCheck } from "./AxisIcons";

const strategyTabs = [
  { id: "pilares", label: "Os 3 Pilares" },
  { id: "metodo", label: "Metodologia (6 Etapas)" },
  { id: "comparativo", label: "Antes & Depois" },
  { id: "pacotes", label: "Pacotes & Contrato" },
];

const StrategyHub = () => {
  const { activeStrategyTab, setActiveStrategyTab, openDiagnosisModal } =
    useAxisStore();
  const tabListRef = useRef(null);
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ width: 0, x: 0, ready: false });

  const updatePill = useCallback(() => {
    const activeEl = tabRefs.current[activeStrategyTab];
    if (!activeEl || !tabListRef.current) return;
    setPillStyle({
      width: activeEl.offsetWidth,
      x: activeEl.offsetLeft,
      ready: true,
    });
  }, [activeStrategyTab]);

  useEffect(() => {
    updatePill();
    const listEl = tabListRef.current;
    if (!listEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updatePill);
    ro.observe(listEl);
    window.addEventListener("resize", updatePill);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePill);
    };
  }, [updatePill]);

  return (
    <section
      id="estrategia"
      className="py-14 sm:py-20 lg:py-24 axis-hairline-t scroll-mt-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Compact ICP Band: 15–50 colaboradores + 4 Niches + Real Pains */}
        <div className="axis-surface rounded-2xl p-6 sm:p-8 mb-12 sm:mb-14">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 axis-hairline-b">
            <div className="max-w-2xl">
              <p className="axis-eyebrow !text-[10px] mb-2">
                Para quem é · 15 a 50 colaboradores
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] axis-text-main leading-snug">
                Infraestrutura AXIS 360° para empresas que já vendem, mas{" "}
                <span className="font-editorial italic font-normal text-gold-gradient">
                  precisam parar de improvisar.
                </span>
              </h3>
            </div>
            <p className="text-xs axis-text-muted uppercase tracking-[0.16em] shrink-0">
              Pessoas · Processos · Tecnologia
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 axis-hairline-b">
            {icpNiches.map((niche, idx) => (
              <div
                key={niche.id}
                className="p-4 rounded-xl axis-elevated flex flex-col gap-1.5"
              >
                <span className="text-[10px] font-semibold axis-accent tabular-nums tracking-[0.16em]">
                  0{idx + 1}
                </span>
                <p className="text-sm font-semibold axis-text-main">
                  {niche.title}
                </p>
                <p className="text-xs axis-text-sub leading-relaxed">
                  {niche.focus}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-6">
            {marketPains.map((pain) => (
              <div key={pain.id} className="space-y-1.5">
                <p className="text-xs font-semibold axis-text-main flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--gold-primary)" }}
                  />
                  <span>{pain.symptom}</span>
                </p>
                <p className="text-xs axis-text-muted leading-relaxed">
                  {pain.reality}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Header + Sliding Pill Tab Switcher */}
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
            ref={tabListRef}
            className="relative flex items-center gap-1 p-1 rounded-full axis-elevated overflow-x-auto no-scrollbar self-start lg:self-auto max-w-full"
            role="tablist"
            aria-label="Estratégia e Metodologia AXIS"
          >
            {pillStyle.ready && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[var(--cta-bg)] transition-[transform,width] duration-300 ease-out"
                style={{
                  width: `${pillStyle.width}px`,
                  transform: `translateX(${pillStyle.x}px)`,
                }}
              />
            )}
            {strategyTabs.map((tab) => {
              const isActive = activeStrategyTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStrategyTab(tab.id)}
                  className={clsx(
                    "relative z-10 min-h-[40px] px-4 sm:px-5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0",
                    isActive
                      ? "text-[var(--cta-text)]"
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
          {activeStrategyTab === "pacotes" && (
            <div className="axis-surface rounded-2xl overflow-hidden">
              <div className="px-6 sm:px-8 py-5 axis-hairline-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] axis-accent">
                    Estrutura de Contratação B2B
                  </p>
                  <p className="text-sm axis-text-sub mt-0.5">
                    Tudo integrado em um{" "}
                    <strong className="axis-text-main">
                      contrato único B2B
                    </strong>
                    , com escopo definido após o diagnóstico executivo.
                  </p>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full axis-elevated axis-text-muted self-start sm:self-auto whitespace-nowrap">
                  Sob aplicação
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 lg:divide-x divide-y lg:divide-y-0 divide-[var(--border-hairline)]">
                {packagesData.map((pkg) => (
                  <article
                    key={pkg.id}
                    className={clsx(
                      "p-6 sm:p-8 flex flex-col justify-between",
                      pkg.featured && "bg-[var(--bg-subtle)]"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-[10px] font-semibold axis-accent tracking-[0.16em] uppercase">
                          {pkg.badge}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.12em] axis-text-muted text-right">
                          {pkg.contractLabel}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold axis-text-main leading-tight">
                        {pkg.name}
                      </h3>
                      <p className="text-sm axis-text-sub mt-2 mb-6 leading-relaxed">
                        {pkg.subtitle}
                      </p>

                      <ul className="space-y-2.5 mb-7">
                        {pkg.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm axis-text-main leading-snug"
                          >
                            <span className="mt-0.5 shrink-0 axis-accent">
                              <IconCheck className="w-4 h-4" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openDiagnosisModal(`Aplicação — Pacote ${pkg.name}`)
                      }
                      className={clsx(
                        "w-full min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-all",
                        pkg.featured
                          ? "axis-btn-primary"
                          : "axis-btn-secondary"
                      )}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <IconArrowRight className="w-4 h-4" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StrategyHub;
