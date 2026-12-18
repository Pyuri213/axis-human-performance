import { useState, useRef } from "react";
import { executiveFaqs } from "../constants";
import useScrollReveal from "../hooks/useScrollReveal";
import SectionHeader from "./ui/SectionHeader";

const ExecutiveFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);

  useScrollReveal(sectionRef, [
    { selector: ".reveal-header", y: 24, duration: 0.7, start: "top 82%" },
    {
      selector: ".faq-item",
      y: 20,
      duration: 0.65,
      stagger: 0.08,
      start: "top 80%",
    },
  ]);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-20 sm:py-28 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <SectionHeader
          eyebrow="Esclarecimentos Estratégicos • FAQ Executivo"
          title="Perguntas Frequentes de"
          highlight="Sócios e Diretores"
          subtitle="Entenda como a AXIS atua na prática dentro da sua organização."
        />

        {/* Accordion List */}
        <div className="space-y-3.5">
          {executiveFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`faq-item axis-surface rounded-2xl border transition-[border-color] duration-300 ${
                  isOpen
                    ? "border-[#cfaf82]/60"
                    : "border-white/10 hover:border-[#cfaf82]/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-lg font-bold axis-text-main leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 font-bold text-sm ${
                      isOpen
                        ? "bg-gold-gradient text-black rotate-45"
                        : "bg-white/5 text-[#cfaf82]"
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className="t-accordion"
                  data-open={isOpen ? "true" : "false"}
                  aria-hidden={!isOpen}
                >
                  <div>
                    <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-white/10 text-xs sm:text-base axis-text-sub leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExecutiveFAQ;
