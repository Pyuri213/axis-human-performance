import { useState } from "react";
import { executiveFaqs } from "../constants";
import useAxisStore from "../store";
import { IconPlus, IconMinus, IconArrowRight, IconCheck } from "./AxisIcons";

const qualificationChecks = [
  "Empresas de 15 a 50 colaboradores",
  "Diagnóstico confidencial direto com os sócios",
  "Mapa de gargalos em Pessoas, Processos e Tecnologia",
];

const ExecutiveFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const { openDiagnosisModal, navigateToHub } = useAxisStore();

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 lg:py-24 axis-hairline-t scroll-mt-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-4">
            <p className="axis-eyebrow mb-2.5">Dúvidas Frequentes</p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.1] axis-text-main">
              Perguntas de{" "}
              <span className="font-editorial italic font-normal text-gold-gradient">
                sócios e diretores.
              </span>
            </h2>
            <p className="mt-3 text-sm axis-text-sub leading-relaxed">
              Respostas diretas sobre como a AXIS atua dentro da sua empresa.
            </p>
          </div>

          {/* Right Hairline Accordion */}
          <div className="lg:col-span-8 axis-hairline-t border-b border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
            {executiveFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-medium axis-text-main group-hover:text-[var(--gold-primary)] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span className="axis-accent shrink-0">
                      {isOpen ? (
                        <IconMinus className="w-4 h-4" />
                      ) : (
                        <IconPlus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-6 text-sm axis-text-sub leading-relaxed animate-soft-reveal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Structured 2-Column Executive CTA Card */}
        <div className="mt-14 sm:mt-16 axis-surface rounded-2xl p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="axis-eyebrow !text-[10px] mb-2">
              Próximo Passo Estratégico
            </p>
            <h3 className="text-xl sm:text-3xl font-semibold axis-text-main leading-tight">
              Substitua o improviso por{" "}
              <span className="font-editorial italic font-normal text-gold-gradient">
                inteligência empresarial.
              </span>
            </h3>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {qualificationChecks.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs sm:text-sm axis-text-sub"
                >
                  <span className="w-5 h-5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-gold)] flex items-center justify-center shrink-0">
                    <IconCheck className="w-3 h-3 axis-accent" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 axis-elevated rounded-xl p-5 sm:p-6 flex flex-col gap-3.5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-semibold axis-accent">
                Aplicação Executiva · Maringá &amp; Brasil
              </p>
              <p className="text-xs sm:text-sm axis-text-sub mt-1 leading-relaxed">
                Avaliamos seu cenário e indicamos o formato ideal entre
                Performance e Strategic.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openDiagnosisModal("CTA Final — Aplicação Diagnóstico Executivo")
              }
              className="w-full min-h-[46px] px-6 py-3 rounded-full text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Aplicar para Diagnóstico Executivo</span>
              <IconArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => navigateToHub("sistema", "system", "avaliacao")}
              className="w-full py-1.5 text-xs font-medium axis-text-muted hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
            >
              Prefere testar antes? Fazer Auto-Avaliação (60s) →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutiveFAQ;
