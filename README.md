# Astron - Evolução do Sistema de Gestão de Vagas

Página interativa de proposta de evolução desenvolvida com Next.js, React, TailwindCSS, shadcn/ui e Framer Motion.

Sistema moderno com cores vibrantes, animações suaves e design premium B2B.

## Stack Tecnológica

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **TailwindCSS**
- **shadcn/ui**
- **Framer Motion**
- **Lucide Icons**

## Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar versão de produção
npm start
```

## Estrutura do Projeto

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globais
├── components/
│   ├── ui/                 # Componentes shadcn/ui
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── Section.tsx         # Componente de seção com animação
│   ├── SectionHeader.tsx   # Cabeçalho de seção
│   ├── FeatureCard.tsx     # Card de funcionalidade
│   ├── ObjectiveCard.tsx   # Card de objetivo
│   ├── PrototypeCard.tsx   # Card de protótipo
│   └── CTAButton.tsx       # Botão de call-to-action
├── lib/
│   ├── utils.ts            # Utilitários
│   └── data.ts             # Dados mockados
└── public/                 # Arquivos estáticos
```

## Seções da Página

1. **Hero Section** - Apresentação do Astron com CTAs e animações de fundo
2. **Objetivo da Atualização** - 3 cards com objetivos principais
3. **Principais Funcionalidades** - 9 funcionalidades incluindo:
   - IA de Triagem
   - Testes Psicotécnicos
   - Gestão de Tarefas Kanban
   - Portal do Candidato
   - Entrevistas em Vídeo
   - Banco de Talentos
   - Automações
   - Dashboards
   - Segurança/LGPD
4. **Protótipo Conceitual** - 4 blocos visuais do Astron
5. **Benefícios e ROI** - 4 resultados esperados
6. **Modelo de Evolução** - 3 fases modulares de implementação
7. **CTA Final** - Mensagem inspiracional sobre o futuro do Astron

## Deploy na Vercel

O projeto está pronto para deploy na Vercel:

1. Faça push do código para um repositório Git
2. Importe o projeto na Vercel
3. A Vercel detectará automaticamente o Next.js e configurará o build

Ou use a CLI da Vercel:

```bash
npm i -g vercel
vercel
```

## Personalização

### Cores Vibrantes
O projeto usa um esquema de cores vibrante:
- **Primary**: Violeta (`hsl(262, 83%, 58%)`)
- **Secondary**: Ciano (`hsl(197, 92%, 61%)`)
- **Accent**: Rosa/Magenta (`hsl(338, 78%, 59%)`)

Edite as variáveis CSS em `app/globals.css` para ajustar.

### Conteúdo
Edite os dados em `lib/data.ts` para modificar:
- Funcionalidades (9 cards)
- Objetivos (3 cards)
- Protótipos (4 blocos)
- Benefícios (4 itens)
- Fases de evolução (3 fases)

### Animações
Ajuste os parâmetros do Framer Motion nos componentes:
- Delays de entrada
- Efeitos hover
- Transições de seção

## Licença

Projeto comercial confidencial.
"# Astron-atualiz-o" 
