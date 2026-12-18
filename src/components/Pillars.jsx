import { useRef } from "react";
import { pillarsData, threeSteps } from "../constants";
import useScrollReveal from "../hooks/useScrollReveal";
import SectionHeader from "./ui/SectionHeader";

const Pillars = () => {
  const sectionRef = useRef(null);

  useScrollReveal(sectionRef, [
    { selector: ".reveal-header", y: 24, duration: 0.75, start: "top 80%" },
    {
      selector: ".pillar-card",
      y: 32,
      duration: 0.75,
      stagger: 0.16,
      start: "top 75%",
    },
  ]);

  return (
    <section
      id="pillars"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Estrutura de Governança & Atuação"
          title="Os Três Pilares da"
          highlight="AXIS Human Performance"
          subtitle="Unimos inteligência comportamental, engenharia operacional e tecnologia proprietária sob uma liderança complementar e orientada a resultados."
        />

        {/* 3 Pillars Grid (Responsive: 1 col Mobile, 2/3 cols Tablet/Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillarsData.map((pillar) => (
            <article
              key={pillar.id}
              className="pillar-card axis-surface rounded-3xl p-6 sm:p-8 lg:p-9 border border-[#cfaf82]/25 hover:border-[#cfaf82] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Number & Pillar Tag */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-gold-gradient">
                    {pillar.number}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold tracking-wider uppercase bg-[#cfaf82]/15 text-[#cfaf82] border border-[#cfaf82]/30">
                    {pillar.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold axis-text-main mb-3 leading-snug">
                  {pillar.title}
                </h3>

                {/* Leadership Badge */}
                <div className="p-3.5 rounded-2xl bg-black/15 border border-white/10 mb-5 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-gold-gradient text-black font-bold flex items-center justify-center shrink-0 text-sm transition-transform duration-200 lg:group-hover:scale-105">
                    {pillar.leaderName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold axis-text-main">
                      {pillar.leaderName}
                    </p>
                    <p className="text-xs text-[#cfaf82] font-medium">
                      {pillar.leaderRole}
                    </p>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm axis-text-sub leading-relaxed mb-6">
                  {pillar.summary}
                </p>

                {/* Capabilities Checklist */}
                <div className="space-y-2.5 mb-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] axis-text-muted">
                    Frentes de Entrega:
                  </p>
                  {pillar.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2.5 text-xs sm:text-sm axis-text-main"
                    >
                      <span className="text-[#cfaf82] font-bold mt-0.5">•</span>
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="pt-5 border-t border-white/10">
                <blockquote className="text-xs italic axis-text-sub border-l-2 border-[#cfaf82] pl-3">
                  &ldquo;{pillar.highlightQuote}&rdquo;
                </blockquote>
              </div>
            </article>
          ))}
        </div>

        {/* Compact 3-Step Method Strip */}
        <div className="mt-14 pt-10 border-t border-white/10">
          <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-[#cfaf82] mb-6">
            Como Entregamos em 3 Passos
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {threeSteps.map((s) => (
              <div
                key={s.step}
                className="axis-surface rounded-2xl p-6 border border-white/10"
              >
                <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#cfaf82] mb-2">
                  PASSO {s.step}
                </span>
                <h4 className="text-base sm:text-lg font-bold axis-text-main mb-2">
                  {s.title}
                </h4>
                <p className="text-xs sm:text-sm axis-text-sub leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pillars;

