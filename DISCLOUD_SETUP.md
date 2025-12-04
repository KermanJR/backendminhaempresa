# 📋 Instruções para Discloud - Backend

## Estrutura do ZIP para Upload

Quando você fizer o upload no Discloud, a estrutura deve ser:

```
nexus-backend.zip
│
├── discloud.config          ← ESTE ARQUIVO NA RAIZ DO ZIP
├── package.json
├── package-lock.json
├── src/
│   ├── index.js
│   ├── services/
│   │   └── emailService.js
│   └── middleware/
│       └── validation.js
├── .env                     ← Será ignorado (adicione variáveis no painel Discloud)
├── .env.example
└── node_modules/            ← OPCIONAL (Discloud faz npm install automaticamente)
```

## Conteúdo do discloud.config

O arquivo `discloud.config` DEVE estar na raiz do ZIP que você enviar (mesma pasta que `package.json`):

```
NAME=nexus-backend
MAIN=src/index.js
RAM=512
VERSION=latest
```

## Passo a Passo para Upload

### 1. Preparar a Pasta Local
```
Sua pasta local: c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server\

Dentro dela deve ter:
✅ discloud.config
✅ package.json
✅ package-lock.json
✅ src/ (com index.js, services/, middleware/)
✅ node_modules/ (opcional)
✅ .env.example
```

### 2. Copiar discloud.config para a Raiz do Server

```powershell
# Se ainda não existe, criar:
cd c:\Users\Kerman\Desktop\portfolio\kerman-s-nexus-main\server
echo "NAME=nexus-backend" > discloud.config
echo "MAIN=src/index.js" >> discloud.config
echo "RAM=512" >> discloud.config
echo "VERSION=latest" >> discloud.config
```

### 3. Criar ZIP (Opcional - Discloud aceita pasta direto)

Se preferir fazer upload de um ZIP:
1. Clique com botão direito em `server/` 
2. "Enviar para" → "Pasta compactada"
3. Renomeie para `nexus-backend.zip`

### 4. Upload no Discloud

**Opção A: Via Dashboard**
1. Acesse https://discloud.app/dashboard
2. Clique em "Nova Aplicação"
3. Faça upload da pasta `server/` OU do arquivo `nexus-backend.zip`
4. Discloud detectará automaticamente o `discloud.config`

**Opção B: Via CLI**
```bash
npm install -g discloud.app
discloud login
discloud upload
```

## Variáveis de Ambiente no Discloud

**Importante**: Não coloque `.env` no ZIP. Adicione as variáveis no painel:

1. Na página da aplicação, clique "Configurações"
2. Selecione "Variáveis de Ambiente"
3. Adicione:

```
NAME: EMAIL_USER
VALUE: nexusdeveloperprofessional@gmail.com

NAME: EMAIL_PASSWORD
VALUE: [sua_senha_de_app_do_gmail]

NAME: PORT
VALUE: 3001

NAME: NODE_ENV
VALUE: production

NAME: FRONTEND_URL
VALUE: https://nexusdeveloper.discloud.app
```

4. Clique "Salvar"
5. Reinicie a aplicação

## Verificar o Deploy

Após upload bem-sucedido:

1. Procure "URL da Aplicação" no painel Discloud
2. Teste: `https://seu-url.discloud.app/api/health`
3. Deve retornar: `{ status: "ok", ... }`

## Solução de Problemas

### "discloud.config not found"
- Verifique que o arquivo está na **raiz** da pasta (mesma pasta que package.json)
- Não deve estar em `server/src/` ou outra subpasta

### "Cannot find module 'express'"
- Discloud faz `npm install` automaticamente
- Se não funcionar, faça manualmente: `npm install` antes de enviar

### "Application doesn't start"
- Verifique `MAIN=src/index.js` no discloud.config
- Confirme que `src/index.js` existe
- Verifique logs no painel Discloud

