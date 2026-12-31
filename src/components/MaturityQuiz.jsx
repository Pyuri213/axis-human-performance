import { useState } from "react";
import { maturityQuizQuestions } from "../constants";
import useAxisStore from "../store";
import { track } from "../lib/analytics";
import { IconArrowRight, IconArrowLeft, IconRefresh } from "./AxisIcons";

const MaturityQuiz = () => {
  const { openDiagnosisModal, setQuizBreakdown } = useAxisStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const handleSelectOption = (questionId, option) => {
    const updated = { ...answers, [questionId]: option };
    setAnswers(updated);

    if (currentStep < maturityQuizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResult(false);
  };

  const totalScore = Math.round(
    Object.values(answers).reduce((acc, curr) => acc + (curr?.score || 0), 0) /
      maturityQuizQuestions.length
  );

  const getMaturityLevel = (score) => {
    if (score < 45) {
      return {
        badge: "Nível Crítico · Operação no Improviso",
        title: "Alta dependência do fundador e gargalos ativos",
        summary:
          "Prioridade imediata: documentar processos no AXIS OS e alinhar o perfil da liderança para reduzir sobrecarga.",
        accent: "var(--negative-accent)",
      };
    }
    if (score < 78) {
      return {
        badge: "Em Estruturação · Potencial Travado",
        title: "Crescimento em andamento, sem padrão total",
        summary:
          "Sua empresa já traciona, mas perde margem com ruídos de comunicação e falta de indicadores contínuos.",
        accent: "var(--gold-primary)",
      };
    }
    return {
      badge: "Alta Maturidade · Pronta para Escala",
      title: "Base sólida preparada para expansão",
      summary:
        "Boa governança instalada. Próximo passo: acelerar indicadores e consolidar o acompanhamento contínuo.",
      accent: "var(--positive-accent)",
    };
  };

  const levelInfo = getMaturityLevel(totalScore);
  const currentQ = maturityQuizQuestions[currentStep];

  return (
    <div id="maturity-quiz" className="axis-surface rounded-2xl p-5 sm:p-8 lg:p-10">
      {!showResult ? (
        <div key={currentQ.id} className="animate-soft-reveal max-w-3xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] axis-accent">
              {currentStep + 1} / {maturityQuizQuestions.length} ·{" "}
              {currentQ.pillar}
            </span>
            <span className="text-xs axis-text-muted tabular-nums">
              {Math.round(
                ((currentStep + 1) / maturityQuizQuestions.length) * 100
              )}
              %
            </span>
          </div>

          <div className="w-full h-[2px] bg-[var(--bg-elevated)] mb-7 overflow-hidden">
            <div
              className="h-full bg-[var(--gold-primary)] transition-all duration-400"
              style={{
                width: `${
                  ((currentStep + 1) / maturityQuizQuestions.length) * 100
                }%`,
              }}
            />
          </div>

          <h3 className="text-lg sm:text-2xl font-semibold axis-text-main mb-5 leading-snug">
            {currentQ.question}
          </h3>

          <div className="divide-y divide-[var(--border-hairline)] axis-hairline-t axis-hairline-b">
            {currentQ.options.map((opt, idx) => {
              const isSelected = answers[currentQ.id]?.label === opt.label;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, opt)}
                  className={`w-full min-h-[56px] py-4 px-2 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors group ${
                    isSelected
                      ? "bg-[var(--bg-subtle)]"
                      : "hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span className="text-xs font-semibold axis-text-muted tabular-nums mt-1">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base axis-text-main leading-relaxed">
                      {opt.label}
                    </span>
                  </div>
                  <span className="axis-text-muted group-hover:text-[var(--gold-primary)] group-hover:translate-x-1 transition-all shrink-0">
                    <IconArrowRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {currentStep > 0 && (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="mt-5 min-h-[40px] text-xs font-medium axis-text-sub hover:text-[var(--gold-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <IconArrowLeft className="w-3.5 h-3.5" />
              <span>Pergunta anterior</span>
            </button>
          )}
        </div>
      ) : (
        <div className="animate-soft-reveal">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 axis-hairline-b">
            <div className="max-w-lg">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-2"
                style={{ color: levelInfo.accent }}
              >
                {levelInfo.badge}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold axis-text-main leading-snug">
                {levelInfo.title}
              </h3>
              <p className="text-sm axis-text-sub mt-2 leading-relaxed">
                {levelInfo.summary}
              </p>
            </div>

            <div className="shrink-0 sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] axis-text-muted">
                Score Preliminar
              </p>
              <p className="text-5xl font-semibold axis-text-main tabular-nums leading-none mt-1">
                {totalScore}
                <span className="text-2xl axis-accent">%</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-6 axis-hairline-b">
            {maturityQuizQuestions.map((q) => {
              const ans = answers[q.id];
              return (
                <div key={q.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="axis-text-muted uppercase tracking-[0.12em] text-[10px] font-semibold">
                      {q.pillar}
                    </span>
                    <span className="tabular-nums axis-text-main font-semibold">
                      {ans?.score || 0}%
                    </span>
                  </div>
                  <p className="text-sm font-medium axis-text-main mb-2">
                    {ans?.diagnosis}
                  </p>
                  <div className="h-1 w-full bg-[var(--bg-elevated)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--gold-primary)] rounded-full transition-all duration-500"
                      style={{ width: `${ans?.score || 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={resetQuiz}
              className="min-h-[44px] px-5 py-2.5 rounded-full text-xs font-medium axis-btn-secondary inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <IconRefresh className="w-3.5 h-3.5" />
              <span>Refazer avaliação</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const breakdown = maturityQuizQuestions.map((q) => ({
                  pillar: q.pillar,
                  score: answers[q.id]?.score || 0,
                  diagnosis: answers[q.id]?.diagnosis || "",
                }));
                const weakPillars = breakdown
                  .filter((item) => item.score < 70)
                  .map((item) => item.pillar);

                setQuizBreakdown(breakdown);
                track("quiz_complete", {
                  score: totalScore,
                  level: levelInfo.badge,
                  weakPillars,
                });
                openDiagnosisModal(
                  `Auto-Diagnóstico: ${totalScore}% (${levelInfo.title})`
                );
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enviar score para análise ({totalScore}%)</span>
              <IconArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaturityQuiz;
