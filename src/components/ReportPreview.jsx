import { useState } from "react";
import clsx from "clsx";
import useAxisStore from "../store";
import AxisSymbol from "./AxisSymbol";
import { IconCheck, IconArrowRight } from "./AxisIcons";

const reportSamples = [
  {
    id: "comportamental",
    tab: "Diagnóstico Comportamental",
    docCode: "DOC-AXIS-01",
    docTitle: "Parecer Executivo — Análise Corporal & Comportamental",
    responsible: "Michele Mattos · CEO",
    scope: "Diretoria, Sócios & Lideranças-Chave",
    summary:
      "Mapeamento de perfis comportamentais, padrões de decisão, atritos internos e compatibilidade entre talento e função.",
    rows: [
      {
        label: "Perfil de Liderança",
        detail: "Leitura executiva de comando, delegação e decisão sob pressão.",
        status: "Concluído",
      },
      {
        label: "Matriz de Compatibilidade",
        detail: "Aderência entre perfil natural de cada gestor e o cargo.",
        status: "Mapeado",
      },
      {
        label: "Mapa de Conflitos",
        detail: "Causas raiz de ruídos de comunicação entre setores.",
        status: "Priorizado",
      },
    ],
  },
  {
    id: "axis-os",
    tab: "Mapa AXIS OS",
    docCode: "DOC-AXIS-02",
    docTitle: "Blueprint Operacional — Sistema AXIS OS",
    responsible: "Andriely · COO / Operações",
    scope: "Comercial, Entrega & Financeiro",
    summary:
      "Documentação viva dos processos críticos para que a operação não dependa apenas da memória do fundador.",
    rows: [
      {
        label: "POPs & Checklists",
        detail: "Fluxo passo a passo das rotinas com responsável e prazo.",
        status: "Padronizado",
      },
      {
        label: "Jornada Comercial & CRM",
        detail: "Lead → Diagnóstico → Proposta → Contrato → Pós-venda.",
        status: "Ativo",
      },
      {
        label: "Governança & Rituais",
        detail: "Cadência semanal de gestão e controle de entregas.",
        status: "Em vigor",
      },
    ],
  },
  {
    id: "plano-90",
    tab: "Plano 90 Dias",
    docCode: "DOC-AXIS-03",
    docTitle: "Roadmap de Execução — Ciclo de 90 Dias",
    responsible: "Diretoria Integrada AXIS",
    scope: "Pessoas · Processos · Tecnologia",
    summary:
      "Cronograma priorizando alívio operacional e metas mensuráveis acompanhadas pela Plataforma AXIS.",
    rows: [
      {
        label: "Dias 01–30 · Organizar",
        detail: "Diagnóstico completo, contratos, funções e base financeira.",
        status: "Etapa 1",
      },
      {
        label: "Dias 31–60 · Executar",
        detail: "Implantação do AXIS OS, alinhamento de líderes e CRM.",
        status: "Etapa 2",
      },
      {
        label: "Dias 61–90 · Medir",
        detail: "Leitura de KPIs, ajustes e prontidão para escala.",
        status: "Etapa 3",
      },
    ],
  },
];

const ReportPreview = () => {
  const [activeTab, setActiveTab] = useState(reportSamples[0].id);
  const { openDiagnosisModal } = useAxisStore();

  const currentDoc =
    reportSamples.find((d) => d.id === activeTab) || reportSamples[0];

  return (
    <div id="deliverables" className="axis-surface rounded-2xl overflow-hidden">
      {/* Document Bar */}
      <div className="px-4 sm:px-6 py-3 axis-hairline-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/axis-seal.png"
            alt="AXIS"
            className="w-6 h-6 rounded-full object-contain shrink-0"
          />
          <span className="text-xs font-semibold axis-text-main">
            Papel Timbrado Oficial AXIS
          </span>
        </div>

        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Modelos de documentos AXIS"
        >
          {reportSamples.map((doc) => {
            const isActive = activeTab === doc.id;
            return (
              <button
                key={doc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(doc.id)}
                className={clsx(
                  "min-h-[38px] sm:min-h-[32px] px-3.5 py-2 sm:py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                    : "axis-text-sub hover:text-[var(--text-primary)]"
                )}
              >
                {doc.tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sheet Body */}
      <div
        key={currentDoc.id}
        className="p-5 sm:p-8 lg:p-10 relative overflow-hidden animate-soft-reveal"
      >
        <AxisSymbol className="pointer-events-none select-none absolute -right-12 -bottom-12 w-56 sm:w-72 opacity-[0.04]" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 axis-hairline-b">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.18em] axis-accent">
              {currentDoc.docCode} · {currentDoc.responsible}
            </p>
            <h3 className="text-lg sm:text-2xl font-semibold axis-text-main mt-1">
              {currentDoc.docTitle}
            </h3>
          </div>
          <span className="text-[11px] axis-text-muted tabular-nums shrink-0">
            {currentDoc.scope}
          </span>
        </div>

        <p className="relative z-10 py-5 text-sm axis-text-sub leading-relaxed max-w-3xl axis-hairline-b">
          {currentDoc.summary}
        </p>

        <div className="relative z-10 divide-y divide-[var(--border-hairline)]">
          {currentDoc.rows.map((row) => (
            <div
              key={row.label}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-center"
            >
              <div className="sm:col-span-4 flex items-center gap-2.5">
                <span className="axis-accent shrink-0">
                  <IconCheck className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold axis-text-main">
                  {row.label}
                </span>
              </div>
              <p className="sm:col-span-6 text-sm axis-text-sub">{row.detail}</p>
              <div className="sm:col-span-2 sm:text-right">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] axis-accent">
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-5 pt-5 axis-hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs axis-text-muted tabular-nums">
            Confidencialidade contratual · CNPJ 67.828.408/0001-27
          </p>
          <button
            type="button"
            onClick={() => openDiagnosisModal(`Entregável: ${currentDoc.tab}`)}
            className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Solicitar este entregável</span>
            <IconArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;
