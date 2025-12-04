# Nexus Backend - Email & Contact Service

Backend simples e eficiente para receber emails de leads e contatos do site Nexus Developer Professional.

## 🚀 Recursos

- ✅ Captura de leads via formulário de email
- ✅ Contato via formulário de contato completo
- ✅ Inscrição em newsletter
- ✅ Validação de dados robusta
- ✅ Emails HTML formatados
- ✅ CORS configurado para frontend
- ✅ Health check endpoint
- ✅ Pronto para Discloud

## 📋 Pré-requisitos

- Node.js 18+
- Gmail com autenticação de aplicativo ativada
- Variáveis de ambiente configuradas

## 🔧 Instalação

### 1. Instalar dependências

```bash
cd server
npm install
```

### 2. Configurar variáveis de ambiente

Copie `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite `.env` com suas credenciais:

```env
EMAIL_USER=nexusdeveloperprofessional@gmail.com
EMAIL_PASSWORD=your_app_password_here
PORT=3001
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Obter Senha de App do Gmail

1. Acesse [myaccount.google.com/security](https://myaccount.google.com/security)
2. Ative "Verificação em 2 etapas"
3. Vá para "Senhas de app"
4. Selecione "Mail" e "Windows Computer"
5. Copie a senha gerada (16 caracteres)
6. Cole em `EMAIL_PASSWORD` no `.env`

## ▶️ Executar

### Desenvolvimento com auto-reload

```bash
npm run dev
```

### Produção

```bash
npm start
```

O servidor será iniciado em `http://localhost:3001`

## 📡 Endpoints

### GET `/api/health`
Health check do servidor

**Resposta:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-04T10:30:00.000Z",
  "service": "Nexus Developer Professional Backend"
}
```

### POST `/api/lead`
Captura lead via formulário de email

**Body:**
```json
{
  "email": "cliente@example.com",
  "name": "João Silva"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Email capturado com sucesso! Verifique sua caixa de entrada."
}
```

### POST `/api/contact`
Contato via formulário completo

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(11) 99999-9999",
  "service": "Desenvolvimento Web",
  "message": "Gostaria de desenvolver um e-commerce para minha loja."
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Mensagem enviada com sucesso! Entraremos em contato em breve."
}
```

### POST `/api/newsletter`
Inscrição em newsletter

**Body:**
```json
{
  "email": "cliente@example.com"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Inscrição realizada com sucesso!"
}
```

## 🎯 Integração com Frontend

### LeadMagnet.tsx

```typescript
const response = await fetch('http://localhost:3001/api/lead', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, name })
});
```

### Contact.tsx

```typescript
const response = await fetch('http://localhost:3001/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, phone, message, service })
});
```

### Newsletter.tsx

```typescript
const response = await fetch('http://localhost:3001/api/newsletter', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email })
});
```

## 🌐 Deployment no Discloud

### 1. Preparar para Discloud

```bash
# Garantir que .env.example está no repositório (sem senhas!)
# Criar arquivo app.js ou usar start script em package.json
```

### 2. Configurar no Discloud

1. Fazer upload do diretório `server` para Discloud
2. Adicionar variáveis de ambiente no painel:
   - `EMAIL_USER`: nexusdeveloperprofessional@gmail.com
   - `EMAIL_PASSWORD`: sua_app_password
   - `FRONTEND_URL`: https://seu-dominio.com
   - `PORT`: 3001 (ou deixar Discloud atribuir)
   - `NODE_ENV`: production

### 3. URLs de Produção

```
Backend: https://seu-app.discloud.app
Endpoints:
- /api/health
- /api/lead
- /api/contact
- /api/newsletter
```

## 🔒 Segurança

- ✅ Validação de todos os campos
- ✅ CORS restrito ao frontend
- ✅ Limite de tamanho de email (254 caracteres)
- ✅ Sanitização de mensagens
- ✅ Variáveis sensíveis em .env
- ✅ Rate limiting (recomendado adicionar express-rate-limit em produção)

## 📊 Logs

O servidor registra:
- ✅ Emails enviados com sucesso
- ❌ Erros de envio de email
- 🔍 Erros de validação
- 📈 Requisições do health check

## 🛠️ Troubleshooting

### "Authentication failed"
- Verifique se a senha de app foi gerada corretamente
- Verifique se EMAIL_USER está correto
- Aguarde 5 minutos após gerar a senha

### "CORS error"
- Verifique se FRONTEND_URL está correto em .env
- Teste com `http://localhost:5173` em desenvolvimento

### "Nodemailer error"
- Verifique conexão com internet
- Confirme que autenticação 2FA está ativada no Gmail
- Tente novamente após 5 minutos

## 📝 Estrutura de Arquivos

```
server/
├── src/
│   ├── index.js              # Servidor principal
│   ├── services/
│   │   └── emailService.js   # Funções de email
│   └── middleware/
│       └── validation.js     # Validação de dados
├── .env                      # Variáveis de ambiente (não commitar!)
├── .env.example              # Template .env
├── .gitignore
├── package.json
└── README.md
```

## 📄 Licença

MIT
