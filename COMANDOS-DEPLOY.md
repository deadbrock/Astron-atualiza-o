# 🚀 Comandos Rápidos para Deploy na Vercel

## Método 1: Via CLI (Mais Rápido)

### 1. Instalar CLI da Vercel (uma vez):
```powershell
npm install -g vercel
```

### 2. Fazer Deploy:
```powershell
# Na pasta do projeto, execute:
vercel
```

### 3. Responda as perguntas:
- Set up and deploy? → **Y**
- Which scope? → Selecione sua conta
- Link to existing project? → **N**
- Project name? → **astron-evolucao**
- Directory? → **./**

### 4. Deploy de Produção:
```powershell
vercel --prod
```

✅ **Pronto!** Você receberá uma URL tipo: `https://astron-evolucao.vercel.app`

---

## Método 2: Via GitHub + Vercel (Deploy Automático)

### 1. Inicializar Git (se ainda não fez):
```powershell
git init
git add .
git commit -m "Deploy inicial - Astron"
```

### 2. Criar Repositório no GitHub:
1. Vá para [github.com/new](https://github.com/new)
2. Nome: `astron-evolucao`
3. Deixe público ou privado
4. NÃO adicione README, .gitignore ou licença
5. Clique em "Create repository"

### 3. Conectar e fazer Push:
```powershell
git remote add origin https://github.com/SEU-USUARIO/astron-evolucao.git
git branch -M main
git push -u origin main
```

### 4. Conectar na Vercel:
1. Acesse [vercel.com](https://vercel.com)
2. Login com GitHub
3. Clique em "Add New Project"
4. Selecione o repositório `astron-evolucao`
5. Clique em "Deploy"

✅ **Benefício**: Cada push no GitHub atualiza automaticamente!

---

## Método 3: Via Interface Web (Sem Git)

### 1. Preparar o projeto:
- Certifique-se que `node_modules` não está no zip

### 2. Criar ZIP:
```powershell
# Crie um zip da pasta do projeto (sem node_modules)
```

### 3. Upload na Vercel:
1. Vá para [vercel.com/new](https://vercel.com/new)
2. Clique em "Deploy from template" ou "Import"
3. Faça upload do ZIP
4. Aguarde o deploy

---

## ⚡ Comandos Úteis

### Testar build localmente antes do deploy:
```powershell
npm run build
npm start
```

### Ver status do deploy:
```powershell
vercel ls
```

### Ver logs do último deploy:
```powershell
vercel logs
```

### Remover um deploy:
```powershell
vercel remove nome-do-projeto
```

---

## 📋 Checklist Pré-Deploy

- [x] `vercel.json` criado
- [x] `.vercelignore` criado
- [x] `package.json` atualizado
- [x] `next.config.js` configurado
- [ ] Teste local funcionando (`npm run dev`)
- [ ] Build local funcionando (`npm run build`)

---

## 🔧 Troubleshooting

### Erro "Command not found: vercel"
```powershell
npm install -g vercel
```

### Erro de Build
```powershell
# Limpe e reconstrua:
rm -rf .next node_modules
npm install
npm run build
```

### Porta em uso no teste local
```powershell
npm run dev -- -p 3001
```

---

## 📱 Após o Deploy

### Teste estes pontos:
- [ ] Página carrega
- [ ] Hero section com animações
- [ ] Scroll suave funciona
- [ ] Cards aparecem com hover
- [ ] Responsivo no mobile
- [ ] Footer aparece

### Compartilhe a URL:
`https://seu-projeto.vercel.app`

---

**Dica**: Use o método CLI (Método 1) para deploy rápido agora, e depois configure o GitHub (Método 2) para deploys automáticos futuros! 🎯
