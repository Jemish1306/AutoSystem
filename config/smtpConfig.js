const dotenv = require("dotenv");
dotenv.config();

const smtpConfig = {
  // Default SMTP configuration (can be overridden by specific providers)
  default: {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true" || false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
  },
  
  // Provider-specific configurations
  gmail: {
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
    from: process.env.GMAIL_USER,
  },
  
  outlook: {
    host: "smtp.office365.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.OUTLOOK_USER,
      pass: process.env.OUTLOOK_PASS,
    },
    from: process.env.OUTLOOK_USER,
  },
  
  sendgrid: {
    host: "smtp.sendgrid.net",
    port: 587,
    secure: false,
    auth: {
      user: "apikey",
      pass: process.env.SENDGRID_API_KEY,
    },
    from: process.env.SENDGRID_FROM,
  },
  
  // General settings
  delayMs: parseInt(process.env.DELAY_MS) || 1000,
  maxRetries: parseInt(process.env.MAX_RETRIES) || 3,
};

module.exports = { smtpConfig };
