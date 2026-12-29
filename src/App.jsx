import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import PlatformHub from "./components/PlatformHub";
import StrategyHub from "./components/StrategyHub";
import ExecutiveFAQ from "./components/ExecutiveFAQ";
import Footer from "./components/Footer";
import DiagnosisModal from "./components/DiagnosisModal";
import ScrollToTop from "./components/ScrollToTop";
import SectionRail from "./components/SectionRail";
import CommandPalette from "./components/CommandPalette";
import useMacbookStore from "./store";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const { theme } = useMacbookStore();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="min-h-screen overflow-x-clip selection:bg-[var(--gold-primary)] selection:text-[var(--bg-primary)]">
      <NavBar onOpenCommand={() => setCommandOpen(true)} />
      <SectionRail />
      <Hero />
      <PlatformHub />
      <StrategyHub />
      <ExecutiveFAQ />
      <Footer />
      <DiagnosisModal />
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
      <ScrollToTop />
    </main>
  );
};

export default App;
