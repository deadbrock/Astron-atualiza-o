import { 
  Brain, 
  Users, 
  Zap, 
  BarChart3, 
  Shield,
  Clock,
  DollarSign,
  Target,
  TrendingUp,
  CheckCircle2,
  ClipboardCheck,
  ListTodo,
  FileText,
  Video,
  Calendar,
  MessageSquare
} from "lucide-react"

// Objetivos da atualização
export const objectives = [
  {
    icon: Clock,
    title: "Redução de Tempo",
    description: "Diminua significativamente o tempo de contratação com automação inteligente e triagem por IA."
  },
  {
    icon: DollarSign,
    title: "Redução de Custos",
    description: "Otimize recursos operacionais eliminando tarefas manuais repetitivas e processos ineficientes."
  },
  {
    icon: Target,
    title: "Decisões Estratégicas",
    description: "Tome decisões baseadas em dados com dashboards em tempo real e análises preditivas."
  }
]

// Principais funcionalidades
export const features = [
  {
    icon: Brain,
    title: "Inteligência Artificial de Triagem",
    description: "Sistema de IA que analisa currículos, identifica competências-chave e classifica candidatos automaticamente por compatibilidade com a vaga.",
    benefit: "Reduz em até 70% o tempo gasto na triagem inicial de candidatos"
  },
  {
    icon: ClipboardCheck,
    title: "Testes Psicotécnicos e Avaliativos",
    description: "Plataforma integrada para aplicação de testes de perfil comportamental, técnicos e psicológicos com correção automática e geração de relatórios.",
    benefit: "Avaliação objetiva e padronizada dos candidatos com insights comportamentais"
  },
  {
    icon: ListTodo,
    title: "Gestão de Tarefas e Workflow",
    description: "Organize e acompanhe todas as tarefas do processo seletivo: triagens, entrevistas, feedbacks e aprovações em um único painel Kanban.",
    benefit: "Visão clara de responsabilidades e prazos, evitando gargalos no processo"
  },
  {
    icon: Users,
    title: "Portal do Candidato",
    description: "Interface moderna e intuitiva onde candidatos acompanham seu processo seletivo, recebem feedback em tempo real e interagem com a empresa.",
    benefit: "Melhora a experiência do candidato e reduz o volume de contatos ao RH"
  },
  {
    icon: Video,
    title: "Entrevistas em Vídeo",
    description: "Sistema de vídeo-entrevistas assíncronas com perguntas pré-gravadas e análise de respostas, além de agendamento de entrevistas ao vivo.",
    benefit: "Flexibilidade para candidatos remotos e economia de tempo dos recrutadores"
  },
  {
    icon: FileText,
    title: "Banco de Talentos Inteligente",
    description: "Repositório centralizado de candidatos com busca avançada por skills, experiências e histórico, reutilizando talentos para novas vagas.",
    benefit: "Reduz tempo de sourcing e aproveita candidatos já avaliados anteriormente"
  },
  {
    icon: Zap,
    title: "Automações de Processo",
    description: "Fluxos automatizados para agendamento de entrevistas, envio de comunicações, notificações e progressão de etapas do processo seletivo.",
    benefit: "Elimina tarefas manuais e garante comunicação consistente e profissional"
  },
  {
    icon: BarChart3,
    title: "Dashboards e Indicadores",
    description: "Painéis executivos com métricas como time-to-hire, custo por contratação, taxa de aprovação e análise de funil de recrutamento.",
    benefit: "Visibilidade completa do processo e identificação de gargalos em tempo real"
  },
  {
    icon: Shield,
    title: "Segurança e LGPD",
    description: "Conformidade total com LGPD, criptografia de dados sensíveis, gestão de consentimento e trilhas de auditoria completas.",
    benefit: "Protege a empresa de riscos legais e garante confiança dos candidatos"
  }
]

// Blocos do protótipo conceitual
export const prototypeBlocks = [
  {
    title: "Dashboard Astron",
    description: "Visão executiva do funil de recrutamento",
    elements: [
      "Métricas em tempo real (vagas abertas, candidatos, etapas)",
      "Gráficos de performance e tendências",
      "Alertas e notificações prioritárias"
    ]
  },
  {
    title: "Portal do Candidato",
    description: "Experiência personalizada para cada candidato",
    elements: [
      "Status em tempo real do processo seletivo",
      "Upload de documentos e informações",
      "Agendamento self-service de entrevistas e testes"
    ]
  },
  {
    title: "Painel de Triagem por IA",
    description: "Classificação automática baseada em competências",
    elements: [
      "Score de compatibilidade por candidato",
      "Destacamento de competências relevantes",
      "Sugestões de perguntas para entrevista"
    ]
  },
  {
    title: "Gestão de Tarefas Kanban",
    description: "Workflow visual do processo seletivo",
    elements: [
      "Colunas personalizáveis por etapa do processo",
      "Atribuição de responsáveis e prazos",
      "Movimentação drag-and-drop de candidatos"
    ]
  }
]

// Benefícios e ROI
export const benefits = [
  {
    icon: TrendingUp,
    title: "Redução de 40-60% no tempo de contratação",
    description: "Triagem automatizada e fluxos otimizados aceleram cada etapa do processo."
  },
  {
    icon: CheckCircle2,
    title: "Menos esforço manual do RH",
    description: "Automações eliminam tarefas repetitivas, liberando a equipe para atividades estratégicas."
  },
  {
    icon: Users,
    title: "Melhor experiência do candidato",
    description: "Comunicação transparente e constante aumenta satisfação e fortalece employer branding."
  },
  {
    icon: BarChart3,
    title: "Visibilidade total do funil",
    description: "Dashboards em tempo real permitem tomada de decisão ágil e baseada em dados."
  }
]

// Fases de evolução
export const evolutionPhases = [
  {
    title: "Fase 1: Fundação",
    items: [
      "Portal do Candidato com self-service",
      "Dashboard de métricas essenciais",
      "Automação de comunicações",
      "Gestão de tarefas básica"
    ]
  },
  {
    title: "Fase 2: Inteligência",
    items: [
      "IA de triagem de currículos",
      "Testes psicotécnicos e avaliativos",
      "Análise preditiva de fit",
      "Banco de talentos inteligente"
    ]
  },
  {
    title: "Fase 3: Otimização",
    items: [
      "Entrevistas em vídeo assíncronas",
      "Integrações com sistemas corporativos",
      "Automações avançadas de workflow",
      "Analytics e relatórios customizados"
    ]
  }
]
