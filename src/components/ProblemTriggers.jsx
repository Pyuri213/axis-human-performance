import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { problemPatterns } from "../constants";
import useAxisStore from "../store";
import SectionHeader from "./ui/SectionHeader";

const ProblemTriggers = () => {
  const sectionRef = useRef(null);
  const { openDiagnosisModal } = useAxisStore();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".problem-card", {
          y: 36,
          opacity: 0,
          scale: 0.96,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".problem-grid",
            start: "top 82%",
            once: true,
          },
        });

        // Apple-style scroll-scrubbed shift on the Before/After transition strip
        gsap.fromTo(
          ".ba-transition-bar",
          { scaleX: 0.94, opacity: 0.6 },
          {
            scaleX: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".ba-transition-bar",
              start: "top 92%",
              end: "top 58%",
              scrub: 0.6,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="problems"
      ref={sectionRef}
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Sinais de Alerta na Operação"
          title="Você reconhece algum destes cenários"
          highlight="na sua empresa?"
          subtitle="Clique no problema que mais trava o seu crescimento hoje para receber um diagnóstico direcionado."
        />

        {/* 6 Concrete B2B Problem Pattern Cards */}
        <div className="problem-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {problemPatterns.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openDiagnosisModal(`Gatilho: ${item.title}`)}
              className="problem-card group text-left axis-surface rounded-2xl p-6 border border-white/10 hover:border-[#cfaf82]/60 transition-[transform,border-color,box-shadow] duration-300 lg:hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cfaf82]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#cfaf82]">
                    {item.code} • {item.tag}
                  </span>
                  <span className="text-xs axis-text-muted group-hover:text-[#cfaf82] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>

                <h3 className="text-lg font-bold axis-text-main leading-snug mb-2.5">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm axis-text-sub leading-relaxed mb-4 italic">
                  &ldquo;{item.symptom}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-[11px] axis-text-muted">
                  <strong className="text-amber-300/90">Custo oculto:</strong>{" "}
                  {item.hiddenCost}
                </p>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#cfaf82]/12 text-[#cfaf82] border border-[#cfaf82]/30">
                    {item.solution}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Compact Apple-style Scroll-Scrubbed Before -> After Transition Strip */}
        <div className="ba-transition-bar mt-10 axis-surface rounded-2xl p-6 sm:p-8 border border-[#cfaf82]/25 grid grid-cols-1 md:grid-cols-11 gap-5 items-center">
          <div className="md:col-span-5 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/80">
              Sem Estrutura
            </span>
            <p className="text-sm sm:text-base font-semibold axis-text-main">
              Decisões no improviso, retrabalho em planilhas e operação presa ao dono.
            </p>
          </div>

          <div className="md:col-span-1 flex items-center justify-center">
            <span className="w-10 h-10 rounded-full bg-gold-gradient text-black font-bold flex items-center justify-center text-lg shadow-[0_0_20px_rgba(207,175,130,0.35)]">
              →
            </span>
          </div>

          <div className="md:col-span-5 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#cfaf82]">
              Com a AXIS
            </span>
            <p className="text-sm sm:text-base font-semibold axis-text-main">
              Equipe alinhada, processos claros e sistemas sob medida com previsibilidade real.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemTriggers;
