/**
 * Validate email format
 */
export function validateEmail(req, res, next) {
  const { email, name } = req.body;

  // Check if email is provided
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email é obrigatório.'
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Email inválido. Por favor, insira um email válido.'
    });
  }

  // Validate name if provided
  if (name && typeof name !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Nome inválido.'
    });
  }

  // Max length validation
  if (email.length > 254) {
    return res.status(400).json({
      success: false,
      message: 'Email muito longo.'
    });
  }

  next();
}

/**
 * Validate contact form data
 */
export function validateContact(req, res, next) {
  const { name, email, message, phone, service } = req.body;

  // Check required fields
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Nome, email e mensagem são obrigatórios.'
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Email inválido.'
    });
  }

  // Validate name length
  if (typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Nome deve ter pelo menos 2 caracteres.'
    });
  }

  // Validate message length
  if (typeof message !== 'string' || message.trim().length < 10) {
    return res.status(400).json({
      success: false,
      message: 'Mensagem deve ter pelo menos 10 caracteres.'
    });
  }

  // Validate phone if provided
  if (phone) {
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    if (!phoneRegex.test(phone) || phone.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Telefone inválido.'
      });
    }
  }

  // Validate service if provided
  if (service && typeof service !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Serviço inválido.'
    });
  }

  next();
}
