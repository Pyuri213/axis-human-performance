import { beforeAfterData, operationPhases } from "../constants";
import { IconCheck, IconMinus } from "./AxisIcons";

const BeforeAfter = () => {
  return (
    <div className="space-y-6">
      {/* Compact Two-Column Comparison */}
      <div className="axis-surface rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-y lg:divide-y-0 divide-[var(--border-hairline)]">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-5 axis-hairline-b">
              <h3 className="text-base sm:text-lg font-semibold axis-text-main">
                Operação no Improviso
              </h3>
              <span
                className="text-[10px] uppercase tracking-[0.16em] font-semibold"
                style={{ color: "var(--negative-accent)" }}
              >
                Sem a AXIS
              </span>
            </div>

            <ul className="space-y-3">
              {beforeAfterData.withoutAxis.slice(0, 5).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm axis-text-sub leading-relaxed"
                >
                  <span
                    className="mt-1 shrink-0"
                    style={{ color: "var(--negative-accent)" }}
                  >
                    <IconMinus className="w-4 h-4" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 bg-[var(--bg-subtle)]">
            <div className="flex items-center justify-between pb-4 mb-5 axis-hairline-b">
              <h3 className="text-base sm:text-lg font-semibold axis-text-main">
                Operação Estruturada
              </h3>
              <span className="text-[10px] uppercase tracking-[0.16em] font-semibold axis-accent">
                Com a AXIS
              </span>
            </div>

            <ul className="space-y-3">
              {beforeAfterData.withAxis.slice(0, 5).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm axis-text-main leading-relaxed"
                >
                  <span className="mt-1 shrink-0 axis-accent">
                    <IconCheck className="w-4 h-4" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Compact 4-Phase Strip */}
      <div className="axis-surface rounded-2xl overflow-hidden">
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
