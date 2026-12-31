import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import clsx from "clsx";
import { methodologySteps } from "../constants";
import useAxisStore from "../store";
import { IconArrowRight } from "./AxisIcons";
import MagneticButton from "./ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const businessScenarios = [
  {
    id: "crescimento",
    label: "Crescimento Desorganizado",
    recommendedStep: 1,
    pillar: "Pilar 02 · Operação & AXIS OS",
    note: "Quando as vendas crescem, o foco imediato é Organizar processos antes de acelerar.",
  },
  {
    id: "sobrecarga",
    label: "Dono Sobrecarregado",
    recommendedStep: 0,
    pillar: "Pilar 01 + 02 · Diagnóstico & Delegação",
    note: "Mapeamos o que depende de você e transferimos o controle para processos e indicadores.",
  },
  {
    id: "equipe",
    label: "Equipe em Conflito",
    recommendedStep: 2,
    pillar: "Pilar 01 · Comportamento & Liderança",
    note: "Alinhamento de perfis, ajuste de funções e rituais para eliminar ruídos internos.",
  },
];

const Methodology = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [activeScenario, setActiveScenario] = useState(null);
  const { openDiagnosisModal } = useAxisStore();
  const current = methodologySteps[activeStep];
  const scenarioObj = businessScenarios.find((s) => s.id === activeScenario);

  const containerRef = useRef(null);
  const scenarioListRef = useRef(null);
  const scenarioRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".method-step-item",
          { opacity: 0, x: -10 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const updatePill = useCallback(() => {
    if (!activeScenario) {
      setPillStyle((prev) => ({ ...prev, ready: false }));
      return;
    }
    const el = scenarioRefs.current[activeScenario];
    if (!el) return;
    setPillStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, [activeScenario]);

  useLayoutEffect(() => {
    updatePill();
  }, [updatePill]);

  useEffect(() => {
    const container = scenarioListRef.current;
    if (!container) return;
    const ro = new ResizeObserver(updatePill);
    ro.observe(container);
    window.addEventListener("resize", updatePill);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePill);
    };
  }, [updatePill]);

  const handleSelectScenario = (scenario) => {
    setActiveScenario(scenario.id);
    setActiveStep(scenario.recommendedStep);
  };

  return (
    <div ref={containerRef} className="axis-surface rounded-2xl overflow-hidden">
      {/* Compact Scenario Selector with Sliding Pill Indicator */}
      <div className="p-5 sm:px-8 sm:py-5 axis-hairline-b bg-[var(--bg-subtle)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.18em] axis-text-muted font-semibold shrink-0">
            Seu cenário hoje:
          </span>
          <div
            ref={scenarioListRef}
            className="relative flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
          >
            {/* Sliding pill indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-full bg-[var(--cta-bg)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.ready ? 1 : 0,
              }}
            />
            {businessScenarios.map((scenario) => {
              const isSelected = activeScenario === scenario.id;
              return (
                <button
                  key={scenario.id}
                  ref={(el) => {
                    scenarioRefs.current[scenario.id] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectScenario(scenario)}
                  className={clsx(
                    "relative z-10 min-h-[40px] sm:min-h-[34px] px-4 py-2 sm:py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 border",
                    isSelected
                      ? "text-[var(--cta-text)] border-transparent"
                      : "axis-btn-secondary"
                  )}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>
        </div>
        {scenarioObj && (
          <p className="mt-3 text-xs sm:text-sm axis-text-sub animate-soft-reveal">
            <span className="axis-accent font-semibold">
              {scenarioObj.pillar}:
            </span>{" "}
            {scenarioObj.note}
          </p>
        )}
      </div>

      {/* 6-Step Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Steps List */}
        <div
          className="lg:col-span-5 divide-y divide-[var(--border-hairline)] axis-hairline-b lg:border-b-0 lg:border-r lg:border-[var(--border-hairline)]"
          role="tablist"
          aria-label="Etapas da metodologia"
        >
          {methodologySteps.map((item, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStep(idx)}
                className={`method-step-item w-full min-h-[52px] px-5 sm:px-7 py-3.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[var(--bg-subtle)]"
                    : "hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <div className="flex items-baseline gap-3.5">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isSelected ? "axis-accent" : "axis-text-muted"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`text-base font-semibold transition-colors ${
                      isSelected ? "axis-text-main" : "axis-text-sub"
                    }`}
                  >
                    {item.verb}
                  </span>
                </div>
                <IconArrowRight
                  className={`w-4 h-4 transition-all ${
                    isSelected
                      ? "axis-accent opacity-100"
                      : "axis-text-muted opacity-30"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Step Detail */}
        <div
          key={current.step}
          className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between animate-soft-reveal"
        >
          <div>
            <p className="axis-eyebrow !text-[10px] mb-3">
              Etapa {current.step} de 06 · {current.verb}
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold axis-text-main leading-snug mb-3">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base axis-text-sub leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="mt-8 pt-5 axis-hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] axis-text-muted">
                Entregável Chave
              </p>
              <p className="text-sm font-semibold axis-text-main mt-0.5">
                {current.deliverable}
              </p>
            </div>
            <MagneticButton
              strength={0.18}
              onClick={() =>
                openDiagnosisModal(`Etapa ${current.verb} — Metodologia AXIS`)
              }
              className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Iniciar nesta etapa</span>
              <IconArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Methodology;
