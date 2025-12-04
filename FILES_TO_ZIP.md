# 📦 Arquivos para Enviar ao Discloud

## Estrutura Exata para o ZIP

Quando você fizer o upload, esta é a estrutura que deve estar:

```
server/
│
├── discloud.config              ✅ OBRIGATÓRIO
├── package.json                 ✅ OBRIGATÓRIO
├── package-lock.json            ✅ RECOMENDADO
├── .env.example                 ✅ BÔNUS (documentação)
├── .gitignore                   ✅ SEGURANÇA
├── README.md                    ✅ BÔNUS (documentação)
├── DISCLOUD_SETUP.md            ✅ BÔNUS (guia)
├── UPLOAD_DISCLOUD.md           ✅ BÔNUS (instruções)
│
├── src/                         ✅ OBRIGATÓRIO
│   ├── index.js                 ✅ OBRIGATÓRIO
│   ├── services/
│   │   └── emailService.js      ✅ OBRIGATÓRIO
│   └── middleware/
│       └── validation.js        ✅ OBRIGATÓRIO
│
└── node_modules/                ⚠️ OPCIONAL (acelera, mas aumenta ZIP)
    └── [108 pacotes]
```

## ✅ Arquivos Essenciais (Mínimo)

Para funcionar, você PRECISA de:

```
✅ discloud.config
✅ package.json
✅ src/index.js
✅ src/services/emailService.js
✅ src/middleware/validation.js
```

## Verificação Rápida

**Pasta atual tem tudo?**

```powershell
cd c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server

# Verificar arquivos essenciais
Test-Path ".\discloud.config"              # Deve ser: True
Test-Path ".\package.json"                 # Deve ser: True
Test-Path ".\src\index.js"                 # Deve ser: True
Test-Path ".\src\services\emailService.js" # Deve ser: True
Test-Path ".\src\middleware\validation.js" # Deve ser: True
```

## 🎯 O que Enviar?

### Opção A: Enviar Toda a Pasta `server/` (Recomendado)
```
Acesse: https://discloud.app/dashboard
Clique: "Nova Aplicação"
Selecione: Pasta server/
Upload: Pronto!
```

### Opção B: Criar ZIP Customizado (Se Não Quer node_modules)
```powershell
cd c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server

# Excluir node_modules para reduzir tamanho
Compress-Archive -Path @(
    "discloud.config",
    "package.json",
    "package-lock.json",
    ".env.example",
    ".gitignore",
    "src"
) -DestinationPath nexus-backend.zip -Force

# Resultado: nexus-backend.zip pequeno (~50KB)
```

Então fazer upload deste ZIP.

### Opção C: Enviar Tudo (Com node_modules)
```powershell
cd c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server

Compress-Archive -Path * -DestinationPath nexus-backend-complete.zip -Force

# Resultado: nexus-backend-complete.zip grande (~100MB)
# Mais rápido no Discloud, mas demora mais para fazer upload
```

---

## 📝 Conteúdo dos Arquivos Essenciais

### discloud.config
```
NAME=nexus-backend
MAIN=src/index.js
RAM=512
VERSION=latest
```

### package.json
```json
{
  "name": "nexus-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/index.js",
    "start": "node src/index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "nodemailer": "^6.9.7",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}
```

### src/index.js
- Servidor Express na porta 3001
- 4 endpoints: /api/health, /api/lead, /api/contact, /api/newsletter
- CORS configurado
- Nodemailer integrado

### src/services/emailService.js
- Funções para enviar emails
- Configuração Gmail SMTP
- Templates HTML profissionais

### src/middleware/validation.js
- Validação de email
- Validação de formulário de contato
- Validação de newsletter

---

## 🎬 Próximos Passos

1. **Copie a pasta `server/`**
   ```
   c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server\
   ```

2. **Ou crie um ZIP** (veja Opção B ou C acima)

3. **Acesse Discloud**
   ```
   https://discloud.app/dashboard
   ```

4. **Clique "Nova Aplicação"**

5. **Faça upload**
   - Pasta `server/` inteira, OU
   - ZIP que você criou

6. **Aguarde "Online"**

7. **Configure variáveis de ambiente**
   - EMAIL_USER
   - EMAIL_PASSWORD
   - PORT
   - NODE_ENV
   - FRONTEND_URL

8. **Teste**
   ```
   https://seu-url.discloud.app/api/health
   ```

---

## ⚠️ NÃO ENVIE

❌ `.env` (arquivo com senhas reais)
❌ `.git` ou `.gitignore` (opcional)
❌ Outros arquivos não essenciais

✅ Mande `.env.example` como documentação
✅ Mande `README.md` como guia
✅ Mande `discloud.config` como configuração

---

## 📋 Checklist

- [ ] Todos os 5 arquivos essenciais existem
- [ ] `discloud.config` está correto
- [ ] `package.json` tem todas as dependências
- [ ] Pasta `src/` tem os 3 arquivos principais
- [ ] Senhas do Gmail estão seguras (não enviadas)
- [ ] ZIP criado (se fizer manualmente)
- [ ] Pronto para fazer upload!

---

## 🚀 Bora lá!

Seu backend está **100% pronto** para Discloud! 🎉

Próximo passo: Faça upload!

