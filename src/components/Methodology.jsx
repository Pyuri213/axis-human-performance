import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { methodologySteps } from "../constants";
import useScrollReveal from "../hooks/useScrollReveal";
import SectionHeader from "./ui/SectionHeader";

const Methodology = () => {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useScrollReveal(sectionRef, [
    { selector: ".reveal-header", y: 24, duration: 0.75, start: "top 80%" },
    { selector: ".method-track", y: 28, duration: 0.75, start: "top 78%" },
  ]);

  // Animate spotlight transition when activeStep changes (reduced-motion safe)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".step-spotlight",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [activeStep] }
  );

  const progressPercentage = ((activeStep + 1) / methodologySteps.length) * 100;

  return (
    <section
      id="methodology"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Metodologia Proprietária • Lógica Operacional"
          title="O que acontece quando sua empresa"
          highlight="contrata a AXIS?"
          subtitle="Seguimos uma engrenagem disciplinada de 6 etapas para transformar diagnóstico em organização real, execução assistida e escala tecnológica."
        />

        {/* Animated Light Pulse Track Connecting All 6 Steps */}
        <div className="method-track">
          <div className="mb-8">
            <div className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-5">
              {/* Active Progress Fill */}
              <div
                className="h-full bg-gold-gradient transition-[width] duration-500 ease-out rounded-full relative"
                style={{ width: `${progressPercentage}%` }}
              />
              {/* Continuous Travelling Light Pulse */}
              <div className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-pulse-beam" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {methodologySteps.map((item, index) => {
                const isSelected = activeStep === index;
                const isCompleted = index <= activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveStep(index)}
                    className={`p-4 rounded-2xl text-left transition-[transform,background-color,color,border-color,opacity,box-shadow] duration-300 cursor-pointer border ${
                      isSelected
                        ? "bg-gold-gradient text-black border-transparent shadow-xl scale-[1.03]"
                        : isCompleted
                        ? "axis-surface axis-text-main border-[#cfaf82]/50"
                        : "axis-surface axis-text-main hover:border-[#cfaf82]/40 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold tracking-widest ${
                          isSelected ? "text-black/75" : "text-[#cfaf82]"
                        }`}
                      >
                        ETAPA {item.step}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected
                            ? "bg-black animate-ping"
                            : isCompleted
                            ? "bg-[#cfaf82]"
                            : "bg-white/20"
                        }`}
                      />
                    </div>
                    <span className="block text-sm sm:text-base lg:text-lg font-bold mt-1">
                      {item.verb}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Highlighted Step Spotlight */}
          <div className="step-spotlight flex flex-col md:flex-row axis-surface rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#cfaf82]/35 items-start md:items-center justify-between gap-6 lg:gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#cfaf82] text-black">
                  ETAPA {methodologySteps[activeStep].step} DE 06
                </span>
                <span className="text-sm font-semibold text-[#cfaf82] uppercase tracking-wider">
                  {methodologySteps[activeStep].verb}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold axis-text-main mb-3">
                {methodologySteps[activeStep].title}
              </h3>
              <p className="text-sm sm:text-base axis-text-sub leading-relaxed">
                {methodologySteps[activeStep].description}
              </p>
            </div>

            <div className="w-full md:w-auto shrink-0 p-6 rounded-2xl bg-black/20 border border-[#cfaf82]/25 md:min-w-[270px]">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#cfaf82] font-bold">
                Entregável Chave
              </span>
              <p className="text-base font-bold axis-text-main mt-1.5">
                {methodologySteps[activeStep].deliverable}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
