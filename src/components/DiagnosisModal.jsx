import { useState, useEffect } from "react";
import useMacbookStore from "../store";
import AxisSymbol from "./AxisSymbol";
import { IconClose, IconCheck, IconArrowRight } from "./AxisIcons";

const DiagnosisModal = () => {
  const { isDiagnosisModalOpen, closeDiagnosisModal, diagnosisPreset } =
    useMacbookStore();

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    role: "Sócio / Proprietário",
    teamSize: "11 a 50 colaboradores",
    bottleneck:
      "Diagnóstico Completo 360° (Pessoas + Processos + Tecnologia)",
    whatsapp: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (diagnosisPreset) {
      setFormData((prev) => ({
        ...prev,
        bottleneck: diagnosisPreset,
      }));
    }
    setSubmitted(false);
  }, [diagnosisPreset, isDiagnosisModalOpen]);

  if (!isDiagnosisModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const text = [
      `*SOLICITAÇÃO DE DIAGNÓSTICO EMPRESARIAL — AXIS*`,
      ``,
      `*Nome:* ${formData.name || "Não informado"}`,
      `*Empresa:* ${formData.company || "Não informada"}`,
      `*Cargo:* ${formData.role}`,
      `*Porte:* ${formData.teamSize}`,
      `*Foco / Gargalo:* ${formData.bottleneck}`,
      `*WhatsApp:* ${formData.whatsapp}`,
      formData.notes ? `*Cenário:* ${formData.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/5544999999999?text=${encodeURIComponent(text)}`;
  };

  const inputClass =
    "w-full min-h-[46px] px-4 py-2.5 rounded-xl axis-elevated axis-text-main text-base sm:text-sm focus:outline-none focus:border-[var(--gold-primary)] transition-colors";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 axis-overlay backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={closeDiagnosisModal}
    >
      <div
        className="axis-surface w-full max-w-2xl rounded-2xl p-5 sm:p-8 relative my-auto max-h-[92vh] overflow-y-auto animate-soft-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeDiagnosisModal}
          aria-label="Fechar modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full axis-btn-secondary flex items-center justify-center cursor-pointer"
        >
          <IconClose className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2.5 mb-3">
              <AxisSymbol className="w-6 h-6" />
              <span className="axis-eyebrow !text-[10px]">
                Atendimento Executivo · Maringá / PR
              </span>
            </div>

            <h3
              id="modal-title"
              className="text-xl sm:text-2xl font-semibold axis-text-main pr-10"
            >
              Diagnóstico de Maturidade Empresarial
            </h3>
            <p className="text-xs sm:text-sm axis-text-sub mt-1.5 mb-5 leading-relaxed">
              Preencha os dados para estruturarmos sua análise preliminar.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Ex: João Silva"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Nome da sua empresa"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                    Seu Cargo
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Sócio / Proprietário">
                      Sócio / Proprietário
                    </option>
                    <option value="CEO / Diretor Executivo">
                      CEO / Diretor Executivo
                    </option>
                    <option value="Diretor de Operações / COO">
                      Diretor de Operações / COO
                    </option>
                    <option value="Gestor / Liderança">
                      Gestor / Liderança
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                    Porte da Equipe
                  </label>
                  <select
                    value={formData.teamSize}
                    onChange={(e) =>
                      setFormData({ ...formData, teamSize: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Até 10 colaboradores">
                      Até 10 colaboradores
                    </option>
                    <option value="11 a 50 colaboradores">
                      11 a 50 colaboradores
                    </option>
                    <option value="51 a 200 colaboradores">
                      51 a 200 colaboradores
                    </option>
                    <option value="Acima de 200 colaboradores">
                      Acima de 200 colaboradores
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                    WhatsApp Corporativo *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={(e) =>
                      setFormData({ ...formData, whatsapp: e.target.value })
                    }
                    placeholder="(44) 99999-9999"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                    Frente Prioritária
                  </label>
                  <input
                    type="text"
                    value={formData.bottleneck}
                    onChange={(e) =>
                      setFormData({ ...formData, bottleneck: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] axis-text-muted mb-1.5">
                  Cenário Atual (Opcional)
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Descreva brevemente o momento da empresa..."
                  className={inputClass}
                />
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeDiagnosisModal}
                  className="min-h-[44px] px-6 rounded-full text-xs sm:text-sm font-medium axis-btn-secondary cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-7 rounded-full text-xs sm:text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Gerar protocolo</span>
                  <IconArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full axis-elevated axis-accent flex items-center justify-center mx-auto mb-4">
              <IconCheck className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-semibold axis-text-main mb-2">
              Protocolo estruturado
            </h3>
            <p className="text-sm axis-text-sub max-w-md mx-auto mb-5 leading-relaxed">
              Os dados de{" "}
              <strong className="axis-text-main">{formData.company}</strong>{" "}
              estão prontos para envio à diretoria de operações (Andriely — COO).
            </p>

            <div className="p-4 rounded-xl axis-elevated text-left text-xs space-y-1.5 mb-6 max-w-md mx-auto axis-text-sub">
              <p>
                <strong className="axis-text-main">Responsável:</strong>{" "}
                {formData.name} ({formData.role})
              </p>
              <p>
                <strong className="axis-text-main">Porte:</strong>{" "}
                {formData.teamSize}
              </p>
              <p>
                <strong className="axis-text-main">Foco:</strong>{" "}
                {formData.bottleneck}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-7 py-2.5 rounded-full text-sm font-semibold axis-btn-primary inline-flex items-center justify-center gap-2"
              >
                <span>Enviar pelo WhatsApp</span>
                <IconArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={closeDiagnosisModal}
                className="min-h-[44px] px-6 py-2.5 rounded-full text-sm font-medium axis-btn-secondary cursor-pointer"
              >
                Concluir
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiagnosisModal;
