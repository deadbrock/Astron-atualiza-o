# Instruções de Uso

## 1. Instalar Dependências

Abra o terminal nesta pasta e execute:

```bash
npm install
```

Aguarde a instalação de todas as dependências (React, Next.js, TailwindCSS, etc.).

## 2. Executar o Projeto

Após a instalação, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em: **http://localhost:3000**

## 3. Visualizar a Página

Abra seu navegador e acesse http://localhost:3000 para ver a proposta comercial interativa.

## 4. Personalizar Conteúdo

Para modificar os textos, títulos e descrições, edite o arquivo:

```
lib/data.ts
```

Este arquivo contém todos os dados mockados organizados em arrays.

## 5. Personalizar Cores

Para ajustar o esquema de cores, edite as variáveis CSS em:

```
app/globals.css
```

## 6. Build para Produção

Quando estiver pronto para fazer o deploy:

```bash
npm run build
npm start
```

## 7. Deploy na Vercel

### Opção A: Via Interface Web
1. Acesse https://vercel.com
2. Faça login com sua conta
3. Clique em "Add New Project"
4. Importe este repositório
5. A Vercel configurará automaticamente

### Opção B: Via CLI
```bash
npm i -g vercel
vercel
```

## Estrutura de Componentes

- **Section**: Wrapper de seção com animação de entrada
- **SectionHeader**: Cabeçalho padronizado com título e subtítulo
- **FeatureCard**: Card para funcionalidades (com ícone, descrição e benefício)
- **ObjectiveCard**: Card para objetivos (design circular)
- **PrototypeCard**: Card para protótipos conceituais
- **CTAButton**: Botão com animação e ícone opcional

Todos os componentes são reutilizáveis e podem ser facilmente adaptados.

## Troubleshooting

### Erro de instalação
Se houver erros na instalação, tente:
```bash
npm cache clean --force
npm install
```

### Porta já em uso
Se a porta 3000 estiver ocupada:
```bash
npm run dev -- -p 3001
```

### Erro de TypeScript
Certifique-se de que todos os arquivos .ts e .tsx estão salvos corretamente.

## Suporte

Para dúvidas técnicas, consulte:
- [Documentação do Next.js](https://nextjs.org/docs)
- [Documentação do TailwindCSS](https://tailwindcss.com/docs)
- [Documentação do Framer Motion](https://www.framer.com/motion/)
