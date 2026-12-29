import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { companyInfo } from "../constants";
import useMacbookStore from "../store";
import { IconArrowRight } from "./AxisIcons";

const Hero = () => {
  const heroRef = useRef(null);
  const { openDiagnosisModal, navigateToHub } = useMacbookStore();

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-reveal",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.07 }
      ).fromTo(
        ".hero-media",
        { opacity: 0, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.75 },
        "-=0.4"
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clear Editorial Copy — Visible Above the Fold on Mobile & Desktop */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="hero-reveal axis-eyebrow mb-4">
              Inteligência Empresarial · Maringá, PR
            </p>

            <h1 className="hero-reveal text-3xl sm:text-5xl xl:text-[4rem] font-semibold tracking-[-0.025em] leading-[1.07] axis-text-main">
              Empresas organizadas,{" "}
              <span className="font-editorial italic font-normal text-gold-gradient pr-1">
                eficientes
              </span>{" "}
              e preparadas para crescer.
            </h1>

            <p className="hero-reveal max-w-xl mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg axis-text-sub leading-relaxed">
              {companyInfo.heroSubheadline}
            </p>

            <div className="hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mt-7 sm:mt-8">
              <button
                type="button"
                onClick={() => openDiagnosisModal("Diagnóstico Executivo")}
                className="min-h-[46px] px-7 py-3 rounded-full text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Solicitar Diagnóstico</span>
                <IconArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigateToHub("sistema", "system", "avaliacao")}
                className="min-h-[46px] px-6 py-3 rounded-full text-sm font-medium axis-btn-secondary inline-flex items-center justify-center cursor-pointer"
              >
                Auto-Avaliação Grátis (60s)
              </button>
            </div>

            {/* Quiet Formula Summary */}
            <p className="hero-reveal mt-7 text-xs axis-text-muted leading-relaxed">
              <span className="axis-accent font-semibold">Fórmula:</span>{" "}
              {companyInfo.formula.join(" · ")}
            </p>
          </div>

          {/* Right: Authentic Brand Photo — Compact on Mobile */}
          <div className="lg:col-span-5 hero-media">
            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-hairline)] shadow-2xl">
              <img
                src="/brand/axis-wall-logo.jpg"
                alt="AXIS Human Performance Diagnostic System"
                className="w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-square object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4"
                style={{
                  background:
                    "linear-gradient(to top, var(--hero-scrim-from), var(--hero-scrim-via), transparent)",
                }}
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] axis-accent font-semibold">
                    Assinatura Institucional
                  </p>
                  <p
                    className="text-xs sm:text-sm font-medium mt-0.5"
                    style={{ color: "var(--hero-caption-text)" }}
                  >
                    Diagnostic System · Estratégia & Tecnologia
                  </p>
                </div>
                <span
                  className="text-[11px] tabular-nums shrink-0"
                  style={{ color: "var(--hero-caption-muted)" }}
                >
                  Est. 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
