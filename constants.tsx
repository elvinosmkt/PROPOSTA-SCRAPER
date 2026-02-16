
import { ProposalContent } from './types';

export const PROPOSAL_DATA: ProposalContent = {
  title: "Social Model Radar",
  client: "Dilson Stein New Models",
  proposer: "Wilson Stein",
  presentation: "O Social Model Radar é a primeira plataforma de Scouting 2.0 que utiliza Inteligência Artificial Generativa (GPT-4o) para transformar a busca de talentos no Instagram. Substituímos o processo manual e demorado de 'scrolling infinito' por uma operação estratégica, automatizada e precisa, capaz de encontrar, analisar e classificar perfis em segundos.",
  scenario: "Atualmente, scouters e agências perdem horas navegando manualmente no Instagram, salvando prints e organizando planilhas despadronizadas. Esse processo manual resulta em baixa produtividade, perda de talentos promissores por fadiga visual e falta de dados concretos sobre o engajamento real dos candidatos antes do primeiro contato.",
  objectives: [
    "Automatizar 90% do processo de descoberta de talentos (Scouting).",
    "Eliminar o trabalho manual de busca e organização de perfis.",
    "Entregar dossiês completos com análise de engajamento via IA.",
    "Centralizar a gestão de leads em um CRM visual (Kanban).",
    "Aumentar o ROI da operação de captação com dados precisos."
  ],
  scope: [
    {
      title: "Busca Inteligente (AI Search)",
      description: "Digite em linguagem natural (ex: 'Mulheres ruivas, 18-25 anos, SP'). A IA traduz em queries complexas e varre o Instagram.",
      icon: "🧠"
    },
    {
      title: "Scraper em Tempo Real",
      description: "Integração via Apify para extração de dados ao vivo. Sem banco de dados velho; análise do perfil no momento da busca.",
      icon: "🕵️‍♂️"
    },
    {
      title: "AI Scoring & Análise",
      description: "Cada perfil recebe uma nota (0-100) e um resumo executivo gerado por IA analisando fotos, bio e legenda.",
      icon: "📊"
    },
    {
      title: "CRM & Pipeline Visual",
      description: "Gestão estilo Kanban (Novo Lead -> Em Análise -> Contatado -> Agenciado) para organizar o funil de talentos.",
      icon: "🗂️"
    },
    {
      title: "Comparativo Side-by-Side",
      description: "Ferramenta para colocar dois perfis lado a lado e comparar métricas de engajamento e estética antes da abordagem.",
      icon: "⚖️"
    },
    {
      title: "Dashboard de ROI",
      description: "Métricas de negócio em tempo real: Quantos leads captados, taxa de conversão e performance do time de scouting.",
      icon: "📈"
    }
  ],
  benefits: [
    "Economia de centenas de horas de trabalho manual.",
    "Dados reais e atualizados (Scraping Live).",
    "Código Fonte Incluso (Propriedade Intelectual).",
    "Suporte Técnico de 2 meses garantido."
  ],
  milestones: [
    {
      phase: "Setup & Infraestrutura",
      duration: "Imediato",
      description: "Configuração do ambiente em nuvem e deploy da estrutura base."
    },
    {
      phase: "Desenvolvimento Core",
      duration: "15 Dias",
      description: "Integração com Apify, Calibragem da IA e Construção do Dashboard."
    },
    {
      phase: "Entrega & Handover",
      duration: "30 Dias",
      description: "Plataforma 100% testada, entrega do código fonte e treinamento."
    }
  ],
  payments: [
    { label: "Setup Inicial", value: 8000, condition: "Assinatura do Contrato (Início Imediato)" },
    { label: "Entrega Final", value: 7000, condition: "Na entrega da plataforma (Handover)" }
  ]
};

export const ABOUT_WILSON = {
  title: "Inovação em Scouting",
  name: "Wilson Stein",
  role: "Head de Inovação",
  description: "Liderando a transformação digital no agenciamento, Wilson Stein traz o conceito de 'Scouting 2.0'. Sua visão é clara: a tecnologia não substitui o olheiro, mas dá a ele superpoderes. O Social Model Radar é a materialização dessa visão, unindo a sensibilidade humana com a precisão da Inteligência Artificial."
};
