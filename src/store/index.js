import { create } from "zustand";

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

  // Diagnosis Modal State
  isDiagnosisModalOpen: false,
  diagnosisPreset: "",
  openDiagnosisModal: (preset = "") =>
    set({ isDiagnosisModalOpen: true, diagnosisPreset: preset }),
  closeDiagnosisModal: () =>
    set({ isDiagnosisModalOpen: false, diagnosisPreset: "" }),

  reset: () =>
    set({
      activeModule: "humano",
    }),
}));

export default useAxisStore;
