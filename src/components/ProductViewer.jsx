import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import useAxisStore from "../store";
import { platformModules } from "../constants";
import AnimatedCounter from "./AnimatedCounter";
import AxisSymbol from "./AxisSymbol";
import { IconCheck, IconArrowRight } from "./AxisIcons";
import MagneticButton from "./ui/MagneticButton";

const radarDataByModule = {
  humano: {
    fileLabel: "modulo-01 / diagnostico-comportamental",
    axes: [
      { label: "Liderança", current: 48, target: 94 },
      { label: "Alinhamento", current: 52, target: 92 },
      { label: "Comunicação", current: 44, target: 90 },
      { label: "Fit de Função", current: 58, target: 96 },
      { label: "Retenção", current: 60, target: 93 },
    ],
    readings: [
      { area: "Perfil de Gestores", value: "98%" },
      { area: "Ruídos Internos", value: "-78%" },
      { area: "Alinhamento", value: "3.2x" },
    ],
  },
  processos: {
    fileLabel: "modulo-02 / axis-os-operacional",
    axes: [
      { label: "Documentação", current: 35, target: 98 },
      { label: "Autonomia", current: 42, target: 88 },
      { label: "Comercial", current: 56, target: 94 },
      { label: "Entrega", current: 62, target: 95 },
      { label: "Governança", current: 40, target: 92 },
    ],
    readings: [
      { area: "Processos (POPs)", value: "100%" },
      { area: "Autonomia", value: "+85%" },
      { area: "Eficiência CRM", value: "2.6x" },
    ],
  },
  cockpit: {
    fileLabel: "modulo-03 / cockpit-saas-indicadores",
    axes: [
      { label: "Telemetria", current: 38, target: 96 },
      { label: "Previsibilidade", current: 46, target: 93 },
      { label: "Automação", current: 32, target: 90 },
      { label: "Auditoria", current: 50, target: 95 },
      { label: "Escala", current: 45, target: 94 },
    ],
    readings: [
      { area: "KPIs Real-Time", value: "24/7" },
      { area: "Planos Ativos", value: "Ativo" },
      { area: "Arquitetura", value: "SaaS" },
    ],
  },
};

const RADAR_W = 400;
const RADAR_H = 310;
const CENTER_X = RADAR_W / 2;
const CENTER_Y = RADAR_H / 2 + 4;
const MAX_RADIUS = 96;

function getPoint(index, total, value) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = (value / 100) * MAX_RADIUS;
  return {
    x: CENTER_X + r * Math.cos(angle),
    y: CENTER_Y + r * Math.sin(angle),
  };
}

function toPolygonPoints(values) {
  return values
    .map((val, i) => {
      const { x, y } = getPoint(i, values.length, val);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

const RadarChart = ({ axes }) => {
  const levels = [25, 50, 75, 100];
  const currentPolyRef = useRef(null);
  const targetPolyRef = useRef(null);
  const dotRefs = useRef([]);
  const valuesRef = useRef({
    current: axes.map((a) => a.current),
    target: axes.map((a) => a.target),
  });
  const tweenRef = useRef(null);

  useEffect(() => {
    const nextCurrent = axes.map((a) => a.current);
    const nextTarget = axes.map((a) => a.target);

    const applyValues = (currArr, targArr) => {
      if (currentPolyRef.current) {
        currentPolyRef.current.setAttribute("points", toPolygonPoints(currArr));
      }
      if (targetPolyRef.current) {
        targetPolyRef.current.setAttribute("points", toPolygonPoints(targArr));
      }
      targArr.forEach((val, i) => {
        const dot = dotRefs.current[i];
        if (!dot) return;
        const pt = getPoint(i, targArr.length, val);
        dot.setAttribute("cx", pt.x.toFixed(1));
        dot.setAttribute("cy", pt.y.toFixed(1));
      });
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (tweenRef.current) tweenRef.current.kill();

    if (reducedMotion) {
      valuesRef.current = { current: [...nextCurrent], target: [...nextTarget] };
      applyValues(nextCurrent, nextTarget);
      return;
    }

    const fromCurrent = [...valuesRef.current.current];
    const fromTarget = [...valuesRef.current.target];
    const proxy = { t: 0 };

    tweenRef.current = gsap.to(proxy, {
      t: 1,
      duration: 0.55,
      ease: "power3.out",
      onUpdate: () => {
        const curr = fromCurrent.map(
          (val, i) => val + (nextCurrent[i] - val) * proxy.t
        );
        const targ = fromTarget.map(
          (val, i) => val + (nextTarget[i] - val) * proxy.t
        );
        valuesRef.current = { current: curr, target: targ };
        applyValues(curr, targ);
      },
      onComplete: () => {
        valuesRef.current = {
          current: [...nextCurrent],
          target: [...nextTarget],
        };
        applyValues(nextCurrent, nextTarget);
      },
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [axes]);

  const initialCurrentPts = toPolygonPoints(valuesRef.current.current);
  const initialTargetPts = toPolygonPoints(valuesRef.current.target);

  return (
    <svg
      viewBox={`0 0 ${RADAR_W} ${RADAR_H}`}
      className="w-full max-w-[360px] h-auto mx-auto select-none overflow-visible"
      role="img"
      aria-label="Gráfico radar comparativo entre cenário atual e meta AXIS"
    >
      {levels.map((lvl) => (
        <polygon
          key={lvl}
          points={toPolygonPoints(axes.map(() => lvl))}
          fill="none"
          stroke="var(--radar-grid)"
          strokeWidth="1"
        />
      ))}

      {axes.map((axis, i) => {
        const end = getPoint(i, axes.length, 100);
        return (
          <line
            key={i}
            x1={CENTER_X}
            y1={CENTER_Y}
            x2={end.x}
            y2={end.y}
            stroke="var(--radar-grid)"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        ref={currentPolyRef}
        points={initialCurrentPts}
        fill="var(--radar-base-fill)"
        stroke="var(--text-muted)"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />

      <polygon
        ref={targetPolyRef}
        points={initialTargetPts}
        fill="var(--radar-fill)"
        stroke="var(--gold-primary)"
        strokeWidth="2"
      />

      {axes.map((_, i) => {
        const pt = getPoint(i, axes.length, valuesRef.current.target[i]);
        return (
          <circle
            key={i}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            cx={pt.x}
            cy={pt.y}
            r="3.5"
            fill="var(--gold-primary)"
          />
        );
      })}

      {axes.map((axis, i) => {
        const pt = getPoint(i, axes.length, 120);
        const anchor =
          pt.x < CENTER_X - 18 ? "end" : pt.x > CENTER_X + 18 ? "start" : "middle";
        return (
          <text
            key={i}
            x={pt.x}
            y={pt.y}
            textAnchor={anchor}
            dominantBaseline="middle"
            fill="var(--text-secondary)"
            fontSize="11.5"
            fontWeight="500"
          >
            {axis.label}
          </text>
        );
      })}
    </svg>
  );
};

const ProductViewer = () => {
  const { activeModule, setActiveModule, openDiagnosisModal } =
    useAxisStore();
  const cardRef = useRef(null);
  const modListRef = useRef(null);
  const modRefs = useRef({});
  const [underline, setUnderline] = useState({ left: 0, width: 0, ready: false });

  const updateUnderline = useCallback(() => {
    const activeEl = modRefs.current[activeModule];
    if (!activeEl) return;
    setUnderline({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeModule]);

  useLayoutEffect(() => {
    updateUnderline();
  }, [updateUnderline]);

  useEffect(() => {
    const container = modListRef.current;
    if (!container) return;
    const ro = new ResizeObserver(updateUnderline);
    ro.observe(container);
    window.addEventListener("resize", updateUnderline);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateUnderline);
    };
  }, [updateUnderline]);

  const currentModule =
    platformModules.find((m) => m.id === activeModule) || platformModules[0];
  const currentRadar =
    radarDataByModule[currentModule.id] || radarDataByModule.humano;

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      id="product-viewer"
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className="axis-surface axis-spotlight rounded-2xl overflow-hidden"
    >
      {/* App Chrome Top Bar with Underline Hairline Module Switcher */}
      <div className="px-4 sm:px-6 pt-3 pb-0 axis-hairline-b flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2.5 min-w-0 sm:pb-3">
          <AxisSymbol className="w-5 h-5 shrink-0" />
          <span className="text-xs font-semibold axis-text-main truncate">
            AXIS Diagnostic System
          </span>
          <span className="hidden md:inline text-xs axis-text-muted font-mono truncate">
            / {currentRadar.fileLabel}
          </span>
        </div>

        <div
          ref={modListRef}
          className="relative flex items-center gap-5 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Módulos do diagnóstico"
        >
          {platformModules.map((mod) => {
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                ref={(el) => {
                  modRefs.current[mod.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveModule(mod.id)}
                className={clsx(
                  "relative pb-3 pt-1 text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0",
                  isActive
                    ? "axis-text-main font-semibold"
                    : "axis-text-muted hover:text-[var(--text-primary)]"
                )}
              >
                {mod.shortName}
              </button>
            );
          })}
          {/* Sliding bronze underline indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[var(--gold-primary)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: `${underline.width}px`,
              transform: `translate3d(${underline.left}px, 0, 0)`,
              opacity: underline.ready ? 1 : 0,
            }}
          />
        </div>
      </div>

      {/* Window Body — kept mounted so RadarChart & dual-layer bars morph smoothly */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Radar Chart */}
        <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between axis-hairline-b lg:border-b-0 lg:border-r lg:border-[var(--border-hairline)]">
          <div className="flex items-center justify-between gap-4 mb-4">
            <p className="text-[10px] uppercase tracking-[0.18em] axis-text-muted font-semibold">
              Mapa de Maturidade · 5 Eixos
            </p>
            <div className="flex items-center gap-3.5 text-[11px] axis-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 border-t border-dashed border-[var(--text-muted)]" />
                Atual
              </span>
              <span className="inline-flex items-center gap-1.5 axis-text-main">
                <span className="w-2 h-2 rounded-full bg-[var(--gold-primary)]" />
                Meta AXIS
              </span>
            </div>
          </div>

          <RadarChart axes={currentRadar.axes} />

          <div
            key={currentModule.id}
            className="mt-5 pt-4 axis-hairline-t grid grid-cols-3 gap-3 text-center sm:text-left animate-soft-reveal"
          >
            {currentRadar.readings.map((r) => (
              <div key={r.area}>
                <p className="text-lg sm:text-2xl font-semibold axis-text-main tabular-nums">
                  <AnimatedCounter value={r.value} />
                </p>
                <p className="text-[11px] axis-text-muted mt-0.5 leading-snug">
                  {r.area}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Module Spec */}
        <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between">
          <div>
            <div key={currentModule.id} className="animate-soft-reveal">
              <p className="axis-eyebrow !text-[10px] mb-2">
                {currentModule.leader}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold axis-text-main leading-snug">
                {currentModule.title}
              </h3>
              <p className="mt-3 text-sm axis-text-sub leading-relaxed">
                {currentModule.description}
              </p>

              <ul className="mt-6 pt-5 axis-hairline-t space-y-2.5">
                {currentModule.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm axis-text-main"
                  >
                    <span className="mt-0.5 axis-accent shrink-0">
                      <IconCheck className="w-4 h-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dual-layer scaleX bars: muted current base -> bronze target */}
            <div className="mt-6 pt-5 axis-hairline-t space-y-2.5">
              {currentRadar.axes.slice(0, 3).map((axis, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="axis-text-sub">{axis.label}</span>
                    <span className="tabular-nums axis-text-main font-medium">
                      {axis.current}% →{" "}
                      <span className="axis-accent">{axis.target}%</span>
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                    <div
                      className="absolute inset-0 rounded-full bg-[var(--gold-primary)] origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ transform: `scaleX(${axis.target / 100})` }}
                    />
                    <div
                      className="absolute inset-0 rounded-full bg-[var(--text-muted)]/60 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ transform: `scaleX(${axis.current / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <MagneticButton
            strength={0.18}
            onClick={() => openDiagnosisModal(currentModule.title)}
            className="mt-6 w-full sm:w-auto self-start min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Solicitar diagnóstico nesta frente</span>
            <IconArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
};

export default ProductViewer;
