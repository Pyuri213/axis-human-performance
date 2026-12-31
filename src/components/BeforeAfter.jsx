import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { beforeAfterData, operationPhases } from "../constants";
import { IconCheck, IconMinus } from "./AxisIcons";

gsap.registerPlugin(ScrollTrigger);

const ComparisonPanel = ({ variant }) => {
  const isAfter = variant === "after";
  const items = (isAfter ? beforeAfterData.withAxis : beforeAfterData.withoutAxis).slice(0, 5);

  return (
    <div
      className={`h-full p-6 sm:p-8 lg:p-10 ${
        isAfter ? "bg-[var(--bg-subtle)]" : "bg-[var(--bg-secondary)]"
      }`}
    >
      <div className="flex items-center justify-between pb-4 mb-5 axis-hairline-b gap-4">
        <h3 className="text-base sm:text-lg font-semibold axis-text-main">
          {isAfter ? "Operação Estruturada" : "Operação no Improviso"}
        </h3>
        <span
          className={`text-[10px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap ${
            isAfter ? "axis-accent" : ""
          }`}
          style={!isAfter ? { color: "var(--negative-accent)" } : undefined}
        >
          {isAfter ? "Com a AXIS" : "Sem a AXIS"}
        </span>
      </div>

      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li
            key={idx}
            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
              isAfter ? "axis-text-main" : "axis-text-sub"
            }`}
          >
            <span
              className={`mt-1 shrink-0 ${isAfter ? "axis-accent" : ""}`}
              style={!isAfter ? { color: "var(--negative-accent)" } : undefined}
            >
              {isAfter ? (
                <IconCheck className="w-4 h-4" />
              ) : (
                <IconMinus className="w-4 h-4" />
              )}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const BeforeAfter = () => {
  const [split, setSplit] = useState(50);
  const draggingRef = useRef(false);
  const frameRef = useRef(null);
  const phaseStripRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".phase-connector-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: phaseStripRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: phaseStripRef }
  );

  const updateSplitFromClientX = (clientX) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, pct)));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplit((prev) => Math.max(8, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplit((prev) => Math.min(92, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplit(8);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplit(92);
    }
  };

  return (
    <div className="space-y-6">
      {/* Desktop: Interactive Draggable Bronze Hairline Curtain Slider */}
      <div className="hidden lg:block axis-surface rounded-2xl overflow-hidden">
        <div
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative select-none cursor-ew-resize min-h-[290px]"
        >
          {/* Base layer: Operação Estruturada */}
          <div className="w-full h-full">
            <ComparisonPanel variant="after" />
          </div>

          {/* Clipped top layer: Operação no Improviso */}
          <div
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <ComparisonPanel variant="before" />
          </div>

          {/* Draggable Bronze Hairline Divider */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Comparar Operação no Improviso e Operação Estruturada"
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={Math.round(split)}
            onKeyDown={handleKeyDown}
            className="absolute top-0 bottom-0 z-20 -translate-x-1/2 flex items-center justify-center focus-visible:outline-none group"
            style={{ left: `${split}%` }}
          >
            <span className="h-full w-[1.5px] bg-[var(--gold-primary)] opacity-90" />
            <span className="absolute w-9 h-9 rounded-full bg-[var(--bg-secondary)] border border-[var(--gold-primary)] shadow-md flex items-center justify-center gap-0.5 transition-transform duration-150 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-[var(--gold-primary)]">
              <span className="w-0.5 h-3 rounded-full bg-[var(--gold-primary)]" />
              <span className="w-0.5 h-3 rounded-full bg-[var(--gold-primary)]" />
            </span>
          </div>
        </div>
        <div className="px-6 py-2.5 axis-hairline-t bg-[var(--bg-subtle)] flex items-center justify-between text-[11px] axis-text-muted">
          <span>← Improviso</span>
          <span>Arraste a cortina ou use as setas para comparar</span>
          <span className="axis-accent font-medium">Estruturada →</span>
        </div>
      </div>

      {/* Mobile & Tablet: Clean Stacked Layout */}
      <div className="lg:hidden axis-surface rounded-2xl overflow-hidden divide-y divide-[var(--border-hairline)]">
        <ComparisonPanel variant="before" />
        <ComparisonPanel variant="after" />
      </div>

      {/* Compact 4-Phase Strip with scroll-triggered bronze connector line */}
      <div ref={phaseStripRef} className="relative axis-surface rounded-2xl overflow-hidden">
        <div
          aria-hidden="true"
          className="phase-connector-line hidden lg:block absolute top-0 left-0 right-0 h-[2px] bg-[var(--gold-primary)] origin-left z-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
          {operationPhases.map((phaseObj, idx) => (
            <div
              key={phaseObj.phase}
              className={`p-5 sm:p-6 ${
                idx === 1 || idx === 3
                  ? "sm:border-l lg:border-l-0 border-[var(--border-hairline)]"
                  : ""
              } ${
                idx >= 2
                  ? "sm:border-t lg:border-t-0 border-[var(--border-hairline)]"
                  : ""
              }`}
            >
              <span className="text-[10px] font-semibold axis-accent tracking-[0.16em] tabular-nums">
                {phaseObj.phase}
              </span>
              <h4 className="text-base font-semibold axis-text-main mt-1">
                {phaseObj.name}
              </h4>
              <p className="text-xs axis-text-muted mt-0.5 leading-snug">
                {phaseObj.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BeforeAfter;
