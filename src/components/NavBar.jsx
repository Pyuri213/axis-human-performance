import { useState, useEffect } from "react";
import { navLinks } from "../constants";
import useAxisStore from "../store";
import {
  IconSun,
  IconMoon,
  IconMenu,
  IconClose,
  IconArrowRight,
} from "./AxisIcons";

const NavBar = ({ onOpenCommand }) => {
  const { theme, toggleTheme, openDiagnosisModal, navigateToHub } =
    useAxisStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (link) => {
    setMobileMenuOpen(false);
    if (link.hub) {
      navigateToHub(link.sectionId, link.hub, link.tab);
    } else {
      document
        .getElementById(link.sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ${
        scrolled ? "axis-glass py-2.5" : "bg-transparent py-3.5 sm:py-4"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="AXIS Human Performance — Início"
        >
          <img
            src="/brand/axis-seal.png"
            alt="Selo AXIS Human Performance"
            className="w-9 h-9 rounded-full object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-[0.26em] axis-text-main leading-none">
              ΛXIS
            </span>
            <span className="text-[9px] tracking-[0.18em] uppercase axis-text-muted mt-1 leading-none">
              Human Performance
            </span>
          </div>
        </a>

        {/* Clean 4-Link Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                type="button"
                onClick={() => handleLink(link)}
                className="text-[13px] font-medium axis-text-sub hover:text-[var(--gold-primary)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Abrir busca rápida (Ctrl+K)"
            title="Busca rápida (Ctrl+K)"
            className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] axis-btn-secondary cursor-pointer"
          >
            <span className="axis-text-sub">Buscar</span>
            <kbd className="font-mono text-[10px] axis-text-muted">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Ativar Tema Claro" : "Ativar Tema Escuro"
            }
            title={theme === "dark" ? "Tema Claro" : "Tema Escuro"}
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full axis-btn-secondary flex items-center justify-center cursor-pointer"
          >
            {theme === "dark" ? (
              <IconSun className="w-4 h-4" />
            ) : (
              <IconMoon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => openDiagnosisModal("Diagnóstico Empresarial")}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold axis-btn-primary cursor-pointer"
          >
            <span>Diagnóstico</span>
            <IconArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="lg:hidden w-10 h-10 rounded-full axis-btn-secondary flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? (
              <IconClose className="w-4 h-4" />
            ) : (
              <IconMenu className="w-4 h-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden axis-glass px-5 pt-4 animate-soft-reveal"
          style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
        >
          <ul className="divide-y divide-[var(--border-hairline)]">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => handleLink(link)}
                  className="w-full py-3.5 text-left text-base font-medium axis-text-main hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openDiagnosisModal("Diagnóstico Mobile");
            }}
            className="w-full min-h-[46px] mt-4 rounded-full text-sm font-semibold axis-btn-primary flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Agendar Diagnóstico Empresarial</span>
            <IconArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};

export default NavBar;
