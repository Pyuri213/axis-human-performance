import useMacbookStore from "../store";
import {
  IconLayers,
  IconUsers,
  IconActivity,
  IconTrending,
  IconArrowRight,
} from "./AxisIcons";

const differentials = [
  {
    icon: IconLayers,
    tag: "AXIS OS",
    title: "Fim da dependência exclusiva do dono.",
    description:
      "Documentamos processos, checklists, contratos e rotinas para que a empresa funcione com autonomia e previsibilidade.",
  },
  {
    icon: IconUsers,
    tag: "Fator Humano",
    title: "A pessoa certa na função certa.",
    description:
      "Análise Corporal e Comportamental Empresarial para mapear líderes, eliminar conflitos na raiz e destravar equipes.",
  },
  {
    icon: IconActivity,
    tag: "Diagnóstico Contínuo",
    title: "Decisões orientadas a dados reais.",
    description:
      "Indicadores objetivos, relatórios claros e planos de ação acompanhados de perto na rotina da organização.",
  },
  {
    icon: IconTrending,
    tag: "Governança & Escala",
    title: "Prontidão para o próximo ciclo.",
    description:
      "Estruturação de comercial, processos, liderança e tecnologia para crescer com margem, ordem e sustentabilidade.",
  },
];

const Highlights = () => {
  const { openDiagnosisModal } = useMacbookStore();

  return (
    <section id="highlights" className="py-20 sm:py-28 lg:py-32 axis-hairline-t">
      <div className="container mx-auto px-5 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="axis-eyebrow mb-4">Diferenciais Executivos</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.08] axis-text-main">
            O fim do improviso na{" "}
            <span className="font-editorial italic font-normal text-gold-gradient">
              gestão empresarial.
            </span>
          </h2>
        </div>

        {/* 4 Clean Differentials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 sm:mb-24">
          {differentials.map((item) => {
            const DifferentialIcon = item.icon;
            return (
              <div key={item.tag} className="pt-6 axis-hairline-t">
                <div className="flex items-center justify-between mb-5">
                  <span className="axis-accent">
                    <DifferentialIcon className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] axis-text-muted font-semibold">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-lg font-semibold axis-text-main mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm axis-text-sub leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Calm Executive Call-To-Action Band */}
        <div className="axis-surface rounded-2xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="axis-eyebrow mb-3">Próximo Passo Estratégico</p>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.015em] axis-text-main leading-tight">
              Pronto para substituir o improviso por{" "}
              <span className="font-editorial italic font-normal text-gold-gradient">
                inteligência empresarial?
              </span>
            </h3>
            <p className="text-sm sm:text-base axis-text-sub mt-3 leading-relaxed">
              Solicite o Diagnóstico Empresarial AXIS e descubra onde estão os
              gargalos humanos, operacionais e estratégicos do seu negócio.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openDiagnosisModal("CTA Final — Diagnóstico Completo")}
            className="self-start lg:self-auto shrink-0 px-7 py-3.5 rounded-full text-sm font-semibold axis-btn-primary inline-flex items-center gap-2.5 cursor-pointer"
          >
            <span>Agendar Diagnóstico</span>
            <IconArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
