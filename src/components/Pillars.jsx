import { pillarsData } from "../constants";
import useMacbookStore from "../store";
import { IconArrowRight } from "./AxisIcons";

const Pillars = () => {
  const { openDiagnosisModal } = useMacbookStore();

  return (
    <div className="axis-surface rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:divide-x divide-y lg:divide-y-0 divide-[var(--border-hairline)]">
        {pillarsData.map((pillar) => (
          <article
            key={pillar.id}
            className="p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-[11px] font-semibold axis-accent tabular-nums tracking-[0.16em]">
                  PILAR {pillar.number}
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] axis-text-muted text-right">
                  {pillar.tag}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold axis-text-main leading-snug mb-4">
                {pillar.title}
              </h3>

              <div className="pb-4 mb-4 axis-hairline-b">
                <p className="text-sm font-semibold axis-text-main">
                  {pillar.leaderName}
                </p>
                <p className="text-xs axis-accent mt-0.5">
                  {pillar.leaderRole}
                </p>
              </div>

              <ul className="space-y-2 mb-6">
                {pillar.capabilities.slice(0, 4).map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm axis-text-sub leading-snug"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--gold-primary)] mt-2 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 axis-hairline-t">
              <blockquote className="font-editorial italic text-base axis-text-sub leading-snug mb-4">
                &ldquo;{pillar.highlightQuote}&rdquo;
              </blockquote>

              <button
                type="button"
                onClick={() =>
                  openDiagnosisModal(`Pilar ${pillar.number}: ${pillar.tag}`)
                }
                className="min-h-[36px] text-xs font-semibold axis-accent hover:underline underline-offset-4 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Consultar este pilar</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Pillars;
