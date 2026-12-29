import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { marketPains } from "../constants";
import useMacbookStore from "../store";
import AnimatedCounter from "./AnimatedCounter";
import { IconArrowRight } from "./AxisIcons";

const Showcase = () => {
  const sectionRef = useRef(null);
  const { openDiagnosisModal } = useMacbookStore();

  useGSAP(
    () => {
      gsap.fromTo(
        ".dossier-row",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-32 axis-hairline-t"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-10">
        {/* Top Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="axis-eyebrow mb-4">O Diagnóstico Real</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] axis-text-main">
              Empresas não travam por falta de esforço. Trava-se por{" "}
              <span className="font-editorial italic font-normal text-gold-gradient">
                gargalos invisíveis.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base axis-text-sub leading-relaxed">
              A AXIS não entrega relatórios teóricos de gaveta. Entramos na
              operação para decodificar o comportamento das pessoas, organizar
              processos no AXIS OS e estruturar a base para crescer com
              previsibilidade.
            </p>
          </div>
        </div>

        {/* Open Architectural Dossier — Hairline rows instead of repetitive boxes */}
        <div className="axis-hairline-t">
          {marketPains.map((item, idx) => (
            <div
              key={item.id}
              className="dossier-row py-8 sm:py-10 axis-hairline-b grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-1">
                <span className="text-xs font-semibold axis-accent tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="text-lg sm:text-xl font-semibold axis-text-main leading-snug">
                  {item.symptom}
                </h3>
              </div>

              <div className="md:col-span-3">
                <p className="text-[10px] uppercase tracking-[0.18em] axis-text-muted mb-1.5">
                  Cenário Comum
                </p>
                <p className="text-sm axis-text-sub leading-relaxed">
                  {item.reality}
                </p>
              </div>

              <div className="md:col-span-4">
                <p className="text-[10px] uppercase tracking-[0.18em] axis-accent mb-1.5 font-semibold">
                  Intervenção AXIS
                </p>
                <p className="text-sm axis-text-main leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Summary Bar */}
        <div className="mt-12 sm:mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex flex-wrap items-center gap-10 sm:gap-14">
            <div>
              <p className="text-3xl sm:text-4xl font-semibold axis-text-main tabular-nums">
                <AnimatedCounter value="3 Frentes" />
              </p>
              <p className="text-xs axis-text-muted mt-1">
                Pessoas · Processos · Tecnologia
              </p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-semibold axis-text-main tabular-nums">
                <AnimatedCounter value="6 Etapas" />
              </p>
              <p className="text-xs axis-text-muted mt-1">
                Do Diagnóstico à Escala
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openDiagnosisModal("Diagnóstico de Gargalos")}
            className="self-start md:self-auto px-6 py-3 rounded-full text-sm font-semibold axis-btn-secondary inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Mapear gargalos da minha empresa</span>
            <IconArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
