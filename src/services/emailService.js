import nodemailer from 'nodemailer';

// Configure transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

/**
 * Send email function
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} htmlContent - HTML content of email
 * @returns {Promise<Object>} - Email sending result
 */
export async function sendEmail(to, subject, htmlContent) {
  try {
    const mailOptions = {
      from: `Nexus Developer Professional <${process.env.EMAIL_USER}>`,
      to: to,
      subject: subject,
      html: htmlContent
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email enviado para ${to}:`, info.response);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Erro ao enviar email para ${to}:`, error.message);
    throw error;
  }
}

/**
 * Send lead magnet email
 * @param {string} email - User email
 * @param {string} name - User name (optional)
 * @param {string} customHTML - Custom HTML content (optional)
 */
export async function sendLeadEmail(email, name = 'Cliente', customHTML = null) {
  const htmlContent = customHTML || `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
      <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
        <h1 style="color: #00ff41; font-size: 28px; margin: 0 0 20px 0;">Nexus Developer Professional</h1>
        
        <h2 style="color: #333; font-size: 22px; margin: 20px 0;">Obrigado por seu interesse! 🎉</h2>
        
        <p style="color: #555; font-size: 16px; line-height: 1.6;">Olá ${name},</p>
        
        <p style="color: #555; font-size: 16px; line-height: 1.6;">
          Recebemos seu email e estamos animados para ajudá-lo a transformar sua ideia em uma solução digital excepcional.
        </p>
        
        <h3 style="color: #00ff41; font-size: 18px; margin: 30px 0 15px 0;">📊 Guia: Quanto Custa sua Solução Digital?</h3>
        
        <p style="color: #555; font-size: 16px; line-height: 1.6;">
          Em breve, você receberá nosso guia completo de investimento em soluções digitais para 2025, incluindo:
        </p>
        
        <ul style="color: #555; font-size: 16px; line-height: 1.8; margin: 15px 0;">
          <li>💰 Estrutura de preços para diferentes tipos de projeto</li>
          <li>🎯 Como calcular o ROI da sua solução digital</li>
          <li>📈 Tendências de tecnologia que afetam custos</li>
          <li>🚀 Estratégias para maximizar investimento</li>
          <li>✅ Checklist para avaliar propostas de desenvolvimento</li>
        </ul>
        
        <hr style="border: none; border-top: 2px solid #00ff41; margin: 30px 0;">
        
        <h3 style="color: #00ff41; font-size: 18px; margin: 20px 0;">Próximos Passos</h3>
        
        <p style="color: #555; font-size: 16px; line-height: 1.6;">
          Um especialista da Nexus Developer Professional entrará em contato com você em breve para discutir sua solução digital ideal.
        </p>
        
        <p style="color: #555; font-size: 16px; line-height: 1.6;">
          Enquanto isso, confira nossos projetos recentes e como transformamos ideias em soluções que geram resultados reais.
        </p>
        
        <div style="background-color: #f9f9f9; border-left: 4px solid #00ff41; padding: 15px; margin: 30px 0; border-radius: 4px;">
          <p style="color: #555; font-size: 14px; margin: 0;">
            <strong>Dúvidas?</strong> Responda este email ou clique no link abaixo para conversar com nossa equipe.
          </p>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://nexusdeveloper.com/contact" style="background-color: #00ff41; color: black; padding: 12px 30px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">
            Conversar Agora
          </a>
        </div>
        
        <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
        
        <p style="color: #999; font-size: 12px; line-height: 1.6; text-align: center;">
          Nexus Developer Professional<br>
          Transformando ideias em soluções digitais extraordinárias<br>
          <a href="https://nexusdeveloper.com" style="color: #00ff41; text-decoration: none;">nexusdeveloper.com</a>
        </p>
      </div>
    </div>
  `;

  return sendEmail(email, '🎉 Bem-vindo! Seu Guia de Investimento Digital Está a Caminho', htmlContent);
}

/**
 * Send contact form confirmation email
 * @param {string} email - Recipient email
 * @param {string} subject - Email subject
 * @param {string} htmlContent - HTML content
 */
export async function sendContactEmail(email, subject, htmlContent) {
  return sendEmail(email, subject, htmlContent);
}

/**
 * Verify email configuration (optional test function)
 */
export async function verifyEmailConfig() {
  try {
    await transporter.verify();
    console.log('✅ Email configuration verified successfully');
    return true;
  } catch (error) {
    console.error('❌ Email configuration error:', error.message);
    return false;
  }
}
