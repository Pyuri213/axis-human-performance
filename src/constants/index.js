const navLinks = [
  { label: "Problemas", href: "#problems" },
  { label: "Auto-Avaliação", href: "#maturity-quiz" },
  { label: "Pilares & Método", href: "#pillars" },
  { label: "FAQ", href: "#faq" },
];

const companyInfo = {
  razaoSocial: "AXIS HUMAN PERFORMANCE LTDA.",
  nomeFantasia: "AXIS HUMAN PERFORMANCE",
  cnpj: "67.828.408/0001-27",
  sede: "Maringá — Paraná",
  whatsapp: "554491578904",
  whatsappDisplay: "+55 44 9157-8904",
  email: "Axishumanoficial@gmail.com",
  instagram: "https://instagram.com/axishumanoficial",
  instagramHandle: "@axishumanoficial",
  horarioAtendimento: "Seg a Sex, 08:00 – 18:00",
  inicioAtividades: "02/07/2026",
  tagline: "AXIS — Inteligência Empresarial",
  subTagline: "HUMAN PERFORMANCE DIAGNOSTIC SYSTEM",
  heroHeadline:
    "Transformamos empresas em negócios organizados, eficientes e preparados para crescer.",
  heroSubheadline:
    "Integramos diagnóstico comportamental de alta precisão, arquitetura de processos e tecnologia própria para eliminar gargalos invisíveis e construir operações escaláveis.",
  formula: [
    "Pessoas",
    "Estratégia",
    "Processos",
    "Tecnologia",
    "Performance Empresarial",
  ],
  logicFlow: [
    "Diagnosticar",
    "Organizar",
    "Executar",
    "Medir",
    "Melhorar",
    "Escalar",
  ],
};



const pillarsData = [
  {
    id: "pilar-1",
    number: "01",
    tag: "COMPORTAMENTO & DIAGNÓSTICO",
    title: "Inteligência Comportamental Aplicada a Negócios",
    leaderName: "Michele Mattos",
    leaderRole: "CEO & Estrategista Comportamental",
    summary:
      "Compreendemos profundamente a mente e o comportamento das pessoas que movem a empresa para eliminar gargalos humanos invisíveis.",
    capabilities: [
      "Análise Corporal Empresarial de sócios, líderes e equipes",
      "Mapeamento de perfil comportamental e tomada de decisão",
      "Identificação de padrões, conflitos internos e travas de liderança",
      "Alinhamento de compatibilidade entre perfil profissional e função",
      "Desenvolvimento emocional e alta performance executiva",
    ],
    highlightQuote:
      "Não analisamos apenas números; decodificamos as pessoas que constroem os números.",
  },
  {
    id: "pilar-2",
    number: "02",
    tag: "ESTRATÉGIA, OPERAÇÃO & COMERCIAL",
    title: "Engenharia Operacional & Execução Real",
    leaderName: "Andriely",
    leaderRole: "COO / Diretora de Operações",
    summary:
      "Transformamos o diagnóstico e a visão estratégica em um sistema operacional vivo, organizado, mensurável e pronto para delegação.",
    capabilities: [
      "Construção do AXIS OS (Manual e Sistema Operacional da Empresa)",
      "Documentação de processos, checklists, contratos e governança",
      "Estruturação comercial completa: CRM, atendimento, vendas e pós-venda",
      "Gestão de projetos, acompanhamento de entregas e controle financeiro",
      "Rituais de gestão e indicadores de produtividade por área",
    ],
    highlightQuote:
      "Tudo o que se repete dentro da empresa precisa deixar de depender da memória e virar processo.",
  },
  {
    id: "pilar-3",
    number: "03",
    tag: "TECNOLOGIA & PLATAFORMA SAAS",
    title: "Sistemas Próprios, Automação e Escala Digital",
    leaderName: "Pablo",
    leaderRole: "CTO / Tecnologia & Desenvolvimento",
    summary:
      "Convertemos metodologia e inteligência consultiva em software escalável, garantindo que a evolução da empresa seja contínua e orientada a dados.",
    capabilities: [
      "Plataforma AXIS — Human Performance Diagnostic System (SaaS)",
      "Dashboards executivos e indicadores de performance em tempo real",
      "Relatórios automáticos e planos de ação assistidos por Inteligência Artificial",
      "Histórico longitudinal de avaliações comportamentais e organizacionais",
      "Desenvolvimento de automações e infraestrutura digital sob medida",
    ],
    highlightQuote:
      "A consultoria gera o diagnóstico profundo; a tecnologia transforma esse conhecimento em escala contínua.",
  },
];


const maturityQuizQuestions = [
  {
    id: "q1",
    pillar: "Processos & Autonomia",
    question:
      "Se você (sócio/fundador) precisar se ausentar por 15 dias hoje, o que acontece com a empresa?",
    options: [
      {
        label: "A operação trava ou cai drasticamente; quase tudo depende de mim.",
        score: 25,
        diagnosis: "Dependência Crítica do Fundador",
      },
      {
        label: "Funciona parcialmente, mas surgem muitos erros e ligações diárias.",
        score: 55,
        diagnosis: "Processos Sem Padronização Completa",
      },
      {
        label: "Segue rodando com processos documentados e líderes autônomos.",
        score: 95,
        diagnosis: "Alta Autonomia Operacional",
      },
    ],
  },
  {
    id: "q2",
    pillar: "Comportamento & Liderança",
    question:
      "Como você avalia o alinhamento comportamental da sua equipe e liderança hoje?",
    options: [
      {
        label: "Há conflitos frequentes, ruídos de comunicação e líderes sobrecarregados.",
        score: 25,
        diagnosis: "Desalinhamento Comportamental e de Liderança",
      },
      {
        label: "Temos pessoas boas, mas algumas parecem estar na função errada.",
        score: 60,
        diagnosis: "Necessidade de Mapeamento de Perfil por Função",
      },
      {
        label: "Perfis mapeados, funções bem distribuídas e liderança madura.",
        score: 95,
        diagnosis: "Sinergia Humana Consolidada",
      },
    ],
  },
  {
    id: "q3",
    pillar: "Estrutura Comercial & AXIS OS",
    question:
      "Como funcionam os processos internos e o funil comercial da sua empresa?",
    options: [
      {
        label: "Estão apenas na cabeça das pessoas; não temos manual nem CRM estruturado.",
        score: 20,
        diagnosis: "Ausência de Sistema Operacional (AXIS OS)",
      },
      {
        label: "Temos algumas planilhas e rotinas, mas falta padrão no pós-venda e entrega.",
        score: 55,
        diagnosis: "Operação Parcialmente Estruturada",
      },
      {
        label: "Tudo documentado em checklists, contratos padronizados e CRM ativo.",
        score: 95,
        diagnosis: "Engenharia Operacional Madura",
      },
    ],
  },
  {
    id: "q4",
    pillar: "Indicadores & Tecnologia",
    question:
      "De que forma as decisões estratégicas são tomadas na organização?",
    options: [
      {
        label: "Quase sempre no 'feeling' e urgência, apagando incêndios do dia a dia.",
        score: 20,
        diagnosis: "Gestão Reativa Sem Telemetria",
      },
      {
        label: "Olhamos o financeiro básico, mas faltam indicadores claros de produtividade.",
        score: 55,
        diagnosis: "Visibilidade Parcial de Indicadores",
      },
      {
        label: "Acompanhamos dashboards em tempo real, metas e planos de ação claros.",
        score: 95,
        diagnosis: "Gestão Orientada a Dados",
      },
    ],
  },
];


const executiveFaqs = [
  {
    question: "A AXIS é uma consultoria tradicional?",
    answer:
      "Não. Consultorias tradicionais costumam entregar relatórios teóricos que acabam engavetados. A AXIS é uma empresa de Inteligência e Performance Empresarial que atua na prática unindo três pontas: Comportamento Humano (Michele Mattos), Engenharia Operacional e Processos (Andriely) e Tecnologia Escalável (Pablo).",
  },
  {
    question:
      "Como funciona a Análise Corporal e Comportamental Empresarial na prática?",
    answer:
      "Diferente de uma análise individual isolada, nossa abordagem corporativa mapeia o perfil dos sócios, gestores e colaboradores para identificar como cada pessoa pensa, decide, reage à pressão e lidera. Isso permite resolver conflitos internos, destravar líderes e alocar cada profissional na função onde ele entrega máxima performance.",
  },
  {
    question:
      "Minha empresa já vende bem, mas vive desorganizada. Por onde começamos?",
    answer:
      "Começamos sempre pela Etapa 01: Diagnosticar. Realizamos uma radiografia humana e operacional para descobrir onde estão os gargalos invisíveis (processos centralizados no dono, falhas de comunicação, retrabalho ou falta de indicadores) e, em seguida, estruturamos o seu AXIS OS (Sistema Operacional da Empresa).",
  },
  {
    question: "O que é o AXIS OS e como ele liberta o dono do operacional?",
    answer:
      "O AXIS OS é a documentação viva de como a sua empresa funciona: processos passo a passo, checklists, scripts comerciais, modelos de contratos, matriz de responsabilidades e rituais de gestão. Com tudo padronizado, a operação deixa de depender da memória das pessoas e passa a rodar com autonomia.",
  },
  {
    question: "A AXIS atende apenas empresas de Maringá/PR ou de todo o Brasil?",
    answer:
      "Nossa sede fica em Maringá — Paraná, onde realizamos atendimentos presenciais e imersões in-company na região, e também atendemos empresas de todo o Brasil através de nossa estrutura digital e da Plataforma AXIS.",
  },
  {
    question: "Para qual porte de empresa a AXIS é recomendada?",
    answer:
      "Atendemos desde empresas em fase de estruturação e crescimento acelerado (que precisam organizar a base para não colapsar) até médias e grandes operações que buscam alinhar lideranças, profissionalizar processos e implementar governança orientada a dados.",
  },
];

const problemPatterns = [
  {
    id: "dependencia-dono",
    code: "01",
    tag: "Operação",
    title: "Empresa dependente do dono",
    symptom:
      "Se você se afasta 3 dias, a operação trava ou todas as decisões voltam para o seu WhatsApp.",
    hiddenCost: "Gargalo no crescimento e esgotamento da diretoria.",
    solution: "Consultoria em Gestão e Processos",
  },
  {
    id: "planilhas-retrabalho",
    code: "02",
    tag: "Tecnologia",
    title: "Caos de planilhas e retrabalho",
    symptom:
      "Sua equipe perde horas copiando informações de uma planilha para outra e ainda comete erros.",
    hiddenCost: "Tempo caro desperdiçado e dados sem confiabilidade.",
    solution: "Sistemas e Aplicativos Sob Medida",
  },
  {
    id: "equipe-desalinhada",
    code: "03",
    tag: "Pessoas",
    title: "Equipe desalinhada e ruídos",
    symptom:
      "Contratações que não se encaixam, conflitos entre setores e líderes sobrecarregados.",
    hiddenCost: "Alto turnover e queda silenciosa de produtividade.",
    solution: "Análise Comportamental de Equipes",
  },
  {
    id: "crescimento-sem-clareza",
    code: "04",
    tag: "Estratégia",
    title: "Crescimento sem previsibilidade",
    symptom:
      "A empresa cresceu, mas ficou difícil saber onde surgem atrasos e o que priorizar primeiro.",
    hiddenCost: "Decisões no achismo e margem corroída.",
    solution: "Análise Empresarial",
  },
  {
    id: "presenca-digital-fraca",
    code: "05",
    tag: "Posicionamento",
    title: "Site que não gera autoridade",
    symptom:
      "Seu serviço é excelente, mas quem pesquisa sua empresa online não sente confiança para entrar em contato.",
    hiddenCost: "Perda silenciosa de clientes para concorrentes.",
    solution: "Criação de Sites Sob Medida",
  },
  {
    id: "falta-indicadores",
    code: "06",
    tag: "Controle",
    title: "Falta de indicadores em tempo real",
    symptom:
      "Você só descobre que o mês foi ruim ou que uma meta falhou depois que ele já acabou.",
    hiddenCost: "Reação tardia a quedas de performance.",
    solution: "Plataforma & Dashboards AXIS",
  },
];

const threeSteps = [
  {
    step: "01",
    title: "Diagnóstico 360°",
    desc: "Mapeamos onde estão os gargalos em pessoas, processos e tecnologia — sem achismos.",
  },
  {
    step: "02",
    title: "Estruturação Sob Medida",
    desc: "Organizamos rotinas (AXIS OS), alinhamos lideranças e construímos sistemas ou sites sob medida.",
  },
  {
    step: "03",
    title: "Escala Previsível",
    desc: "Acompanhamento com indicadores claros para sua operação rodar com autonomia e margem.",
  },
];

const footerLinks = [
  { label: "Problemas que Resolvemos", href: "#problems" },
  { label: "Auto-Avaliação Online", href: "#maturity-quiz" },
  { label: "Pilares & Método", href: "#pillars" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export {
  navLinks,
  companyInfo,
  problemPatterns,
  threeSteps,
  pillarsData,
  maturityQuizQuestions,
  executiveFaqs,
  footerLinks,
};
