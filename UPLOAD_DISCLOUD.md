# 🎯 GUIA FINAL - Faça Upload do Backend no Discloud

## ✅ Verificação Pré-Upload

Sua pasta `server/` já contém:

```
✅ discloud.config          ← Configuração para Discloud
✅ package.json             ← Dependências
✅ src/index.js             ← Servidor principal
✅ src/services/            ← Serviços de email
✅ src/middleware/          ← Validação
✅ .env.example             ← Template de variáveis
✅ .gitignore               ← Arquivo seguro
✅ node_modules/            ← Dependências instaladas
✅ DISCLOUD_SETUP.md        ← Guia Discloud
```

**Tudo pronto para upload!**

---

## 📤 Como Fazer Upload no Discloud

### Opção 1: Upload Direto via Dashboard (Recomendado)

**Passo 1**: Acesse https://discloud.app/dashboard

**Passo 2**: Clique em "Nova Aplicação" ou "+"

**Passo 3**: Na opção "Escolher pasta ou arquivo"
- Navegue até: `c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server\`
- **OU** faça upload da pasta `server` inteira

**Passo 4**: Discloud detectará automaticamente:
- `discloud.config` ✅
- `package.json` ✅
- `src/index.js` ✅

**Passo 5**: Clique "Upload" ou "Deploy"

---

### Opção 2: Criar ZIP Manualmente (Se Necessário)

```powershell
# Abrir PowerShell na pasta server
cd c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server

# Criar ZIP
Compress-Archive -Path * -DestinationPath nexus-backend.zip -Force

# Resultado: nexus-backend.zip na pasta server/
```

Depois fazer upload deste ZIP no Discloud.

---

## ⚙️ Configurar Variáveis de Ambiente no Discloud

**Após o upload bem-sucedido**, no painel da aplicação:

1. Clique em "Configurações"
2. Procure "Variáveis de Ambiente"
3. Clique para adicionar nova variável

**Adicione essas 5 variáveis:**

```
1️⃣  EMAIL_USER
    nexusdeveloperprofessional@gmail.com

2️⃣  EMAIL_PASSWORD
    [Cole aqui sua senha de 16 caracteres do Gmail]
    Exemplo: abcd efgh ijkl mnop

3️⃣  PORT
    3001

4️⃣  NODE_ENV
    production

5️⃣  FRONTEND_URL
    https://nexusdeveloper.discloud.app
```

4. Clique "Salvar" para cada uma
5. Clique "Reiniciar Aplicação" (se houver botão)

---

## 🧪 Testar Após Upload

Após a aplicação estar "Online" (verde) no painel Discloud:

1. **Copie a URL da aplicação**
   - Procure em "URL da Aplicação" ou "Domain"
   - Exemplo: `https://nexus-backend-xyz123.discloud.app`

2. **Teste o health check**
   - Abra no navegador: `https://seu-url.discloud.app/api/health`
   - Deve retornar algo como:
   ```json
   {
     "status": "ok",
     "timestamp": "2025-12-04T10:30:00.000Z",
     "service": "Nexus Developer Professional Backend"
   }
   ```

3. **Se receber erro 404**
   - Verifique se `MAIN=src/index.js` está correto em `discloud.config`
   - Verifique logs no painel Discloud

---

## 🔑 Próximo Passo Após Deploy

Quando o backend estiver **online no Discloud**:

1. **Obtenha a URL real** (mostrada no painel)
2. **Atualize o frontend** em `.env.production`:
   ```
   REACT_APP_API_URL=https://seu-url-real.discloud.app
   ```
3. **Rebuild do frontend**:
   ```bash
   npm run build
   ```
4. **Redeploy do frontend** no Discloud

---

## ❓ Dúvidas Comuns

**P: Preciso enviar node_modules?**
R: Não! Discloud faz `npm install` automaticamente. Mas pode enviar para acelerar.

**P: E o .env?**
R: NÃO envie! Use as variáveis de ambiente no painel Discloud.

**P: Qual é minha URL do backend?**
R: Discloud atribui após o upload. Será mostrada no painel como "URL da Aplicação".

**P: Se der erro ao fazer upload?**
R: Verifique:
- Arquivo `discloud.config` existe na raiz de `server/`
- `package.json` existe
- `src/index.js` existe

---

## 📋 Checklist Final

- [ ] Pasta `server/` contém `discloud.config`
- [ ] `discloud.config` tem: `NAME=nexus-backend` e `MAIN=src/index.js`
- [ ] `package.json` existe na raiz de `server/`
- [ ] `src/index.js` existe e é o arquivo principal
- [ ] Você tem a senha de 16 caracteres do Gmail
- [ ] Acesso ao dashboard Discloud
- [ ] URL do domínio ou subdomínio disponível

---

## 🚀 Está Pronto?

**Agora você pode:**

1. Ir para https://discloud.app/dashboard
2. Fazer upload de `c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server\`
3. Configurar as 5 variáveis de ambiente
4. Aguardar aparecer "Online"
5. Testar o `/api/health`
6. Atualizar frontend e redeploy

**Boa sorte! 🎉**

