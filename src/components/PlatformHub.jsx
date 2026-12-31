import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import useAxisStore from "../store";
import ProductViewer from "./ProductViewer";
import ReportPreview from "./ReportPreview";
import MaturityQuiz from "./MaturityQuiz";

const systemTabs = [
  { id: "radar", label: "Radar 5 Eixos" },
  { id: "entregaveis", label: "Entregáveis Reais" },
  { id: "avaliacao", label: "Auto-Avaliação (60s)" },
];

const PlatformHub = () => {
  const { activeSystemTab, setActiveSystemTab } = useAxisStore();
  const tabListRef = useRef(null);
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

  const updatePill = useCallback(() => {
    const activeEl = tabRefs.current[activeSystemTab];
    if (!activeEl) return;
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeSystemTab]);

  useLayoutEffect(() => {
    updatePill();
  }, [updatePill]);

  useEffect(() => {
    const container = tabListRef.current;
    if (!container) return;
    const ro = new ResizeObserver(updatePill);
    ro.observe(container);
    window.addEventListener("resize", updatePill);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePill);
    };
  }, [updatePill]);

  return (
    <section
      id="sistema"
      className="py-14 sm:py-20 lg:py-24 axis-hairline-t scroll-mt-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Compact Header + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-7 sm:mb-9">
          <div className="max-w-xl">
            <p className="axis-eyebrow mb-2.5">Plataforma & Diagnóstico</p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.1] axis-text-main">
              O sistema por trás da{" "}
              <span className="font-editorial italic font-normal text-gold-gradient">
                clareza empresarial.
              </span>
            </h2>
          </div>

          <div
            ref={tabListRef}
            className="relative flex items-center gap-1 p-1 rounded-full axis-elevated overflow-x-auto no-scrollbar self-start lg:self-auto max-w-full"
            role="tablist"
            aria-label="Recursos da Plataforma AXIS"
          >
            {/* Sliding pill indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[var(--cta-bg)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.ready ? 1 : 0,
              }}
            />
            {systemTabs.map((tab) => {
              const isActive = activeSystemTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSystemTab(tab.id)}
                  className={clsx(
                    "relative z-10 min-h-[40px] px-4 sm:px-5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0",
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
        <div key={activeSystemTab} className="animate-soft-reveal">
          {activeSystemTab === "radar" && <ProductViewer />}
          {activeSystemTab === "entregaveis" && <ReportPreview />}
          {activeSystemTab === "avaliacao" && <MaturityQuiz />}
        </div>
      </div>
    </section>
  );
};

export default PlatformHub;
