import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sendLeadEmail, sendContactEmail } from './services/emailService.js';
import { validateEmail, validateContact } from './middleware/validation.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://nexusdeveloper.discloud.app',
    'https://nexus-backend.discloud.app'
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'Nexus Developer Professional Backend'
  });
});

// Lead Magnet Endpoint - Email Capture
app.post('/api/lead', validateEmail, async (req, res) => {
  try {
    const { email, name } = req.body;

    // Send confirmation email to user
    await sendLeadEmail(email, name);

    // Send notification to admin
    await sendLeadEmail(
      process.env.EMAIL_USER,
      'Novo Lead Capturado',
      `
        <h2>Novo Lead Capturado!</h2>
        <p><strong>Nome:</strong> ${name || 'Não informado'}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Data:</strong> ${new Date().toLocaleString('pt-BR')}</p>
      `
    );

    res.status(200).json({
      success: true,
      message: 'Email capturado com sucesso! Verifique sua caixa de entrada.'
    });
  } catch (error) {
    console.error('Erro ao processar lead:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao processar seu email. Tente novamente.'
    });
  }
});

// Contact Form Endpoint
app.post('/api/contact', validateContact, async (req, res) => {
  try {
    const { name, email, phone, message, service } = req.body;

    // Send confirmation email to user
    const confirmationHTML = `
      <h2>Recebemos sua mensagem!</h2>
      <p>Olá ${name},</p>
      <p>Sua solicitação foi recebida com sucesso. Entraremos em contato em breve.</p>
      <hr>
      <h3>Seus dados:</h3>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Telefone:</strong> ${phone || 'Não informado'}</p>
      <p><strong>Serviço:</strong> ${service || 'Não especificado'}</p>
      <p><strong>Mensagem:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p>Equipe Nexus Developer Professional</p>
    `;

    await sendContactEmail(email, 'Confirmação de Contato - Nexus Developer Professional', confirmationHTML);

    // Send notification email to admin
    const adminHTML = `
      <h2>Novo Contato Recebido!</h2>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Telefone:</strong> ${phone || 'Não informado'}</p>
      <p><strong>Serviço:</strong> ${service || 'Não especificado'}</p>
      <p><strong>Mensagem:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <p><strong>Data:</strong> ${new Date().toLocaleString('pt-BR')}</p>
    `;

    await sendContactEmail(
      process.env.EMAIL_USER,
      `Novo Contato - ${name}`,
      adminHTML
    );

    res.status(200).json({
      success: true,
      message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.'
    });
  } catch (error) {
    console.error('Erro ao processar contato:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao enviar sua mensagem. Tente novamente.'
    });
  }
});

// Newsletter Subscription
app.post('/api/newsletter', validateEmail, async (req, res) => {
  try {
    const { email } = req.body;

    const confirmationHTML = `
      <h2>Bem-vindo à Newsletter Nexus!</h2>
      <p>Obrigado por se inscrever em nossa newsletter.</p>
      <p>Você receberá as últimas novidades sobre desenvolvimento web, tendências de tecnologia e ofertas exclusivas.</p>
      <hr>
      <p>Nexus Developer Professional</p>
    `;

    await sendContactEmail(email, 'Bem-vindo à Newsletter - Nexus Developer Professional', confirmationHTML);

    // Notify admin
    await sendLeadEmail(
      process.env.EMAIL_USER,
      'Nova Inscrição na Newsletter',
      `
        <h2>Novo Inscrito na Newsletter</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Data:</strong> ${new Date().toLocaleString('pt-BR')}</p>
      `
    );

    res.status(200).json({
      success: true,
      message: 'Inscrição realizada com sucesso!'
    });
  } catch (error) {
    console.error('Erro ao processar newsletter:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao processar inscrição. Tente novamente.'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({
    success: false,
    message: 'Erro interno do servidor.'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Servidor Nexus Backend rodando em http://localhost:${PORT}`);
  console.log(`📧 Email: ${process.env.EMAIL_USER}`);
  console.log(`🌍 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});
