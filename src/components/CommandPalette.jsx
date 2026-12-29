import { useState, useEffect, useMemo, useRef } from "react";
import useMacbookStore from "../store";
import { IconClose, IconArrowRight } from "./AxisIcons";

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const {
    theme,
    toggleTheme,
    setActiveModule,
    navigateToHub,
    openDiagnosisModal,
  } = useMacbookStore();

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const actions = useMemo(() => {
    const goHub = (sectionId, hub, tab) => () => {
      onClose();
      navigateToHub(sectionId, hub, tab);
    };

    return [
      {
        group: "Navegação",
        label: "Início",
        hint: "01",
        run: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
      {
        group: "Sistema",
        label: "Radar 5 Eixos — Diagnóstico Humano",
        hint: "Sistema",
        run: () => {
          setActiveModule("humano");
          goHub("sistema", "system", "radar")();
        },
      },
      {
        group: "Sistema",
        label: "Radar 5 Eixos — AXIS OS & Processos",
        hint: "Sistema",
        run: () => {
          setActiveModule("processos");
          goHub("sistema", "system", "radar")();
        },
      },
      {
        group: "Sistema",
        label: "Radar 5 Eixos — Cockpit SaaS & IA",
        hint: "Sistema",
        run: () => {
          setActiveModule("cockpit");
          goHub("sistema", "system", "radar")();
        },
      },
      {
        group: "Sistema",
        label: "Entregáveis & Papel Timbrado AXIS",
        hint: "Aba",
        run: goHub("sistema", "system", "entregaveis"),
      },
      {
        group: "Sistema",
        label: "Auto-Avaliação de Maturidade (60s)",
        hint: "Quiz",
        run: goHub("sistema", "system", "avaliacao"),
      },
      {
        group: "Estratégia",
        label: "Os 3 Pilares (Michele, Andriely, Pablo)",
        hint: "Aba",
        run: goHub("estrategia", "strategy", "pilares"),
      },
      {
        group: "Estratégia",
        label: "Metodologia (6 Etapas) & Seletor de Cenário",
        hint: "Aba",
        run: goHub("estrategia", "strategy", "metodo"),
      },
      {
        group: "Estratégia",
        label: "Comparativo Antes & Depois + 4 Fases",
        hint: "Aba",
        run: goHub("estrategia", "strategy", "comparativo"),
      },
      {
        group: "Navegação",
        label: "Perguntas Frequentes (FAQ)",
        hint: "04",
        run: () => {
          onClose();
          document
            .getElementById("faq")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        },
      },
      {
        group: "Ações",
        label: "Solicitar Diagnóstico Empresarial",
        hint: "Modal",
        run: () => {
          onClose();
          openDiagnosisModal("Command Palette — Diagnóstico Executivo");
        },
      },
      {
        group: "Ações",
        label:
          theme === "dark"
            ? "Mudar para Tema Claro (Linho Quente)"
            : "Mudar para Tema Escuro (Obsidian Espresso)",
        hint: "Tema",
        run: () => {
          toggleTheme();
          onClose();
        },
      },
    ];
  }, [
    theme,
    toggleTheme,
    setActiveModule,
    navigateToHub,
    openDiagnosisModal,
    onClose,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4 axis-overlay backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Busca rápida executiva"
      onClick={onClose}
    >
      <div
        className="axis-surface w-full max-w-lg rounded-2xl overflow-hidden animate-soft-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 axis-hairline-b">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ir para seção, aba, módulo ou ação..."
            className="w-full bg-transparent text-base sm:text-sm axis-text-main placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca rápida"
            className="axis-text-muted hover:text-[var(--text-primary)] cursor-pointer p-1"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm axis-text-muted">
              Nenhum resultado para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.run}
                className="w-full min-h-[52px] px-5 py-3 flex items-center justify-between gap-4 text-left hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer group"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium axis-text-main truncate">
                    {item.label}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.16em] axis-text-muted mt-0.5">
                    {item.group}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] axis-text-muted font-mono">
                    {item.hint}
                  </span>
                  <IconArrowRight className="w-3.5 h-3.5 axis-text-muted group-hover:text-[var(--gold-primary)] group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 axis-hairline-t bg-[var(--bg-subtle)] flex items-center justify-between text-[10px] axis-text-muted">
          <span>AXIS Quick Navigation</span>
          <span className="font-mono">ESC para fechar</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
