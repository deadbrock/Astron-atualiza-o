# Deploy na Vercel - Astron

## Opção 1: Deploy via Interface Web (Recomendado)

### Passo a Passo:

1. **Acesse a Vercel**
   - Vá para [vercel.com](https://vercel.com)
   - Faça login com GitHub, GitLab ou Bitbucket

2. **Importe o Projeto**
   - Clique em "Add New Project"
   - Se o código estiver no Git:
     - Selecione o repositório
   - Se o código estiver local:
     - Use a opção "Import Git Repository"
     - Ou faça push para GitHub primeiro

3. **Configuração Automática**
   - A Vercel detecta automaticamente que é Next.js
   - Configurações padrão já estão corretas:
     - Framework: Next.js
     - Build Command: `npm run build`
     - Output Directory: `.next`
     - Install Command: `npm install`

4. **Deploy**
   - Clique em "Deploy"
   - Aguarde o build (2-3 minutos)
   - Receba a URL pública: `https://seu-projeto.vercel.app`

## Opção 2: Deploy via CLI

### Instalação da CLI:

```bash
npm i -g vercel
```

### Deploy:

```bash
# Na pasta do projeto, execute:
vercel

# Siga as instruções:
# - Set up and deploy? [Y/n] → Y
# - Which scope? → Selecione sua conta
# - Link to existing project? [y/N] → N
# - What's your project's name? → astron-apresentacao
# - In which directory is your code located? → ./
```

### Deploy de Produção:

```bash
vercel --prod
```

## Opção 3: Deploy via GitHub (Recomendado para CI/CD)

### 1. Criar Repositório no GitHub

```bash
# Na pasta do projeto:
git init
git add .
git commit -m "Initial commit - Astron"
git branch -M main
git remote add origin https://github.com/seu-usuario/astron.git
git push -u origin main
```

### 2. Conectar na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Clique em "Import Git Repository"
3. Selecione o repositório `astron`
4. A Vercel configura automaticamente
5. Clique em "Deploy"

**Benefício**: Cada push para `main` faz deploy automático!

## Configurações Importantes

### ✅ Já Configurado:
- `vercel.json` - Configurações do projeto
- `.vercelignore` - Arquivos ignorados no deploy
- `package.json` - Scripts corretos
- `next.config.js` - Configuração Next.js

### Variáveis de Ambiente:
Este projeto **não precisa** de variáveis de ambiente.

Se precisar no futuro:
1. Vá em Project Settings → Environment Variables
2. Adicione as variáveis necessárias

## Domínio Customizado (Opcional)

### Após o Deploy:

1. Vá em Project Settings → Domains
2. Adicione seu domínio personalizado
3. Configure o DNS conforme instruções da Vercel

Exemplos:
- `astron.seudominio.com.br`
- `proposta.seudominio.com.br`

## Verificação Pós-Deploy

### Checklist:

- [ ] Site carrega corretamente
- [ ] Todas as seções aparecem
- [ ] Animações funcionam
- [ ] Scroll suave funciona
- [ ] Cards com hover funcionam
- [ ] Responsivo (teste mobile)

### URLs Geradas:

- **Preview**: `https://astron-xxx.vercel.app` (deploy de teste)
- **Production**: `https://astron.vercel.app` (deploy principal)

## Troubleshooting

### Erro de Build:

```bash
# Teste localmente antes:
npm run build
npm start
```

### Erro 404:

- Verifique se `app/page.tsx` existe
- Verifique se o build foi concluído

### Erro de Dependências:

```bash
# Limpe e reinstale:
rm -rf node_modules package-lock.json
npm install
```

## Atualizações Futuras

### Via Git (se conectado):
```bash
git add .
git commit -m "Atualização XYZ"
git push
```

Deploy automático é acionado!

### Via CLI:
```bash
vercel --prod
```

## Monitoramento

Acesse o Dashboard da Vercel para:
- Ver logs de build
- Analisar performance
- Ver analytics de acesso
- Gerenciar domínios

## URLs Úteis

- Dashboard: https://vercel.com/dashboard
- Documentação: https://vercel.com/docs
- Status: https://vercel-status.com

---

**Pronto!** Seu projeto Astron estará no ar em poucos minutos. 🚀
