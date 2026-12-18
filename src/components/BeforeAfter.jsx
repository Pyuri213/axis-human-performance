import { useRef } from "react";
import { beforeAfterData } from "../constants";
import useScrollReveal from "../hooks/useScrollReveal";
import SectionHeader from "./ui/SectionHeader";

const BeforeAfter = () => {
  const sectionRef = useRef(null);

  useScrollReveal(sectionRef, [
    { selector: ".reveal-header", y: 24, duration: 0.7, start: "top 82%" },
    {
      selector: ".ba-card",
      y: 28,
      duration: 0.75,
      stagger: 0.18,
      start: "top 78%",
    },
  ]);

  return (
    <section
      id="before-after"
      ref={sectionRef}
      className="py-20 sm:py-28 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Transformação Organizacional • Antes & Depois"
          title="A diferença entre crescer no caos e"
          highlight="escalar com método."
        />

        {/* Before vs After Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Without AXIS */}
          <div className="ba-card axis-surface rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-400">
                  Cenário Comum de Mercado
                </span>
                <h3 className="text-xl sm:text-2xl font-bold axis-text-main mt-1">
                  Operação no Improviso (Sem a AXIS)
                </h3>
              </div>
              <span className="w-9 h-9 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center font-bold text-sm shrink-0">
                ✕
              </span>
            </div>

            <ul className="space-y-4">
              {beforeAfterData.withoutAxis.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-sm axis-text-sub leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold">
                    ✕
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* With AXIS */}
          <div className="ba-card axis-surface rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-[#cfaf82]/50">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#cfaf82]">
                  Padrão de Inteligência Empresarial
                </span>
                <h3 className="text-xl sm:text-2xl font-bold axis-text-main mt-1">
                  Operação Estruturada (Com a AXIS)
                </h3>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#cfaf82] text-black flex items-center justify-center font-bold text-sm shrink-0">
                ✓
              </span>
            </div>

            <ul className="space-y-4">
              {beforeAfterData.withAxis.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-sm axis-text-main font-medium leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-[#cfaf82]/20 text-[#cfaf82] flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
