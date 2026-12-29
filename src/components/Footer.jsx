import { companyInfo, footerLinks } from "../constants";
import useAxisStore from "../store";
import { IconArrowRight } from "./AxisIcons";

const Footer = () => {
  const { openDiagnosisModal, navigateToHub } = useAxisStore();

  const handleLink = (link) => {
    if (link.hub) {
      navigateToHub(link.sectionId, link.hub, link.tab);
    } else {
      document
        .getElementById(link.sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer id="footer" className="axis-hairline-t pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 axis-hairline-b">
          {/* Col 1: Brand & Legal */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/brand/axis-seal.png"
                alt="Selo AXIS Human Performance"
                className="w-11 h-11 rounded-full object-contain shrink-0"
              />
              <div>
                <span className="block text-base font-semibold tracking-[0.26em] axis-text-main leading-none">
                  ΛXIS
                </span>
                <span className="block text-[9px] tracking-[0.18em] uppercase axis-text-muted mt-1">
                  Human Performance Diagnostic System
                </span>
              </div>
            </div>

            <div className="text-xs axis-text-muted space-y-1.5 tabular-nums mt-4">
              <p className="axis-text-main font-medium">
                {companyInfo.razaoSocial}
              </p>
              <p>
                CNPJ {companyInfo.cnpj} · {companyInfo.sede}
              </p>
              <p>{companyInfo.horarioAtendimento}</p>
              <div className="pt-2 flex flex-col gap-1">
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit hover:text-[var(--gold-primary)] transition-colors"
                >
                  WhatsApp: {companyInfo.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="w-fit hover:text-[var(--gold-primary)] transition-colors"
                >
                  E-mail: {companyInfo.email}
                </a>
                <a
                  href={companyInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit hover:text-[var(--gold-primary)] transition-colors"
                >
                  Instagram: {companyInfo.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3">
            <p className="axis-eyebrow !text-[10px] mb-3">Navegação</p>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleLink(link)}
                    className="axis-text-sub hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Governance */}
          <div className="lg:col-span-4">
            <p className="axis-eyebrow !text-[10px] mb-3">Diretoria</p>
            <ul className="space-y-1.5 text-sm axis-text-sub mb-5">
              <li>
                <span className="axis-text-main font-medium">
                  Michele Mattos
                </span>{" "}
                — CEO
              </li>
              <li>
                <span className="axis-text-main font-medium">Andriely</span> —
                COO / Operações
              </li>
              <li>
                <span className="axis-text-main font-medium">Pablo</span> — CTO
                / Tecnologia
              </li>
            </ul>

            <button
              type="button"
              onClick={() => openDiagnosisModal("Contato via Rodapé")}
              className="text-xs font-semibold axis-accent hover:underline underline-offset-4 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Falar com a diretoria</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs axis-text-muted">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {companyInfo.razaoSocial}
          </p>
          <p className="tracking-[0.2em] uppercase text-[10px] axis-accent">
            Estratégia · Tecnologia · Crescimento
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
