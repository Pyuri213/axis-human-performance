import { create } from "zustand";

const ATTRIBUTION_STORAGE_KEY = "axis-attribution";
const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
];

const getInitialAttribution = () => {
  if (typeof window === "undefined") {
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
      gclid: "",
      fbclid: "",
      referrer: "",
      pathname: "/",
    };
  }

  let stored = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY) || "{}");
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const fromUrl = {};
  let hasUrlAttribution = false;

  for (const key of ATTRIBUTION_PARAMS) {
    const val = params.get(key);
    if (val) {
      fromUrl[key] = val;
      hasUrlAttribution = true;
    }
  }

  const attribution = {
    utm_source: fromUrl.utm_source || stored.utm_source || "",
    utm_medium: fromUrl.utm_medium || stored.utm_medium || "",
    utm_campaign: fromUrl.utm_campaign || stored.utm_campaign || "",
    utm_content: fromUrl.utm_content || stored.utm_content || "",
    utm_term: fromUrl.utm_term || stored.utm_term || "",
    gclid: fromUrl.gclid || stored.gclid || "",
    fbclid: fromUrl.fbclid || stored.fbclid || "",
    referrer: stored.referrer || document.referrer || "",
    pathname: hasUrlAttribution
      ? window.location.pathname
      : stored.pathname || window.location.pathname,
  };

  try {
    sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  return attribution;
};

const getInitialPreset = () => {
  if (typeof window === "undefined") return "";
  const pathname = window.location.pathname.toLowerCase();
  const ref = (new URLSearchParams(window.location.search).get("ref") || "").toLowerCase();
  if (ref === "maringa" || pathname === "/maringa" || pathname.startsWith("/maringa/")) {
    return "Auditoria Rápida — Maringá/PR";
  }
  return "";
};

const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("axis-theme");
    if (saved === "light" || saved === "dark") return saved;
  }
  return "dark";
};

const applyThemeToDOM = (theme) => {
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    localStorage.setItem("axis-theme", theme);
  }
};

const useAxisStore = create((set, get) => ({
  // Active AXIS Platform Module ("humano" | "processos" | "cockpit")
  activeModule: "humano",
  setActiveModule: (moduleId) => set({ activeModule: moduleId }),

  // Hub Tabs (keeps full site compact while preserving 100% of features)
  activeSystemTab: "radar", // "radar" | "entregaveis" | "avaliacao"
  setActiveSystemTab: (tab) => set({ activeSystemTab: tab }),

  activeStrategyTab: "pilares", // "pilares" | "metodo" | "comparativo"
  setActiveStrategyTab: (tab) => set({ activeStrategyTab: tab }),

  navigateToHub: (sectionId, hub, tab) => {
    if (hub === "system" && tab) set({ activeSystemTab: tab });
    if (hub === "strategy" && tab) set({ activeStrategyTab: tab });
    if (typeof document !== "undefined") {
      requestAnimationFrame(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  },

  // Theme State ("dark" | "light")
  theme: getInitialTheme(),
  setTheme: (theme) => {
    applyThemeToDOM(theme);
    set({ theme });
  },
  toggleTheme: () => {
    const nextTheme = get().theme === "dark" ? "light" : "dark";
    applyThemeToDOM(nextTheme);
    set({ theme: nextTheme });
  },

  // Attribution & Quiz Context
  attribution: getInitialAttribution(),
  initialPreset: getInitialPreset(),
  quizBreakdown: null,
  setQuizBreakdown: (breakdown) => set({ quizBreakdown: breakdown }),

  // Diagnosis Modal State
  isDiagnosisModalOpen: false,
  diagnosisPreset: "",
  openDiagnosisModal: (preset = "") =>
    set((state) => ({
      isDiagnosisModalOpen: true,
      diagnosisPreset: preset || state.initialPreset || "",
    })),
  closeDiagnosisModal: () =>
    set({ isDiagnosisModalOpen: false, diagnosisPreset: "" }),

  reset: () =>
    set({
      activeModule: "humano",
      activeSystemTab: "radar",
      activeStrategyTab: "pilares",
    }),
}));

export default useAxisStore;
