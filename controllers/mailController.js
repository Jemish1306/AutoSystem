const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");
const { smtpConfig } = require("../config/smtpConfig");
const dotenv = require("dotenv");

dotenv.config();

const logPath = "./logs/mail-log.txt";

// Ensure logs directory exists
if (!fs.existsSync(path.dirname(logPath))) {
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
}

// Utility function for logging
function log(msg) {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${msg}\n`;
  fs.appendFileSync(logPath, logMessage);
  console.log(`📧 ${msg}`);
}

// Get SMTP configuration based on provider
function getSmtpConfig(provider = 'default') {
  const config = smtpConfig[provider];
  if (!config) {
    throw new Error(`Unknown email provider: ${provider}`);
  }
  
  // Validate required fields
  if (!config.auth.user || !config.auth.pass) {
    throw new Error(`Missing credentials for provider: ${provider}`);
  }
  
  return config;
}

// Create transporter for specific provider
// ...existing code...
function createTransporter(provider) {
  const config = getSmtpConfig(provider);
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth,
    tls: { rejectUnauthorized: false },
    logger: true,
    debug: true
  });
}


// ...existing code...

// Send single email
async function sendEmail(to, subject, message, format = 'html', provider = 'default') {
  try {
    const config = getSmtpConfig(provider);
    // const transporter = createTransporter(provider);
const transporter = nodemailer.createTransport({
  host: config.host,
  port: config.port,
  secure: config.true,
  auth: config.auth,
});

    const mailOptions = {
      from: config.from,
      to,
      subject: subject || "Automated Email",
      [format === 'html' ? 'html' : 'text']: message,
    };

    const info = await transporter.sendMail(mailOptions);
    log(`✅ Email sent to ${to} via ${provider} | Message ID: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    log(`❌ Failed to send email to ${to} via ${provider} | Error: ${error.message}`);
    throw error;
  }
}

// Send bulk emails with delay
async function sendBulkEmails(emails, subject, message, format = 'html', provider = 'default', delay = null) {
  const results = [];
  const delayMs = delay || smtpConfig.delayMs;
  
  log(`🚀 Starting bulk email campaign to ${emails.length} recipients via ${provider}`);
  
  for (let i = 0; i < emails.length; i++) {
    const email = emails[i];
    try {
      const result = await sendEmail(email, subject, message, format, provider);
      results.push({ email, success: true, messageId: result.messageId });
      
      // Add delay between emails (except for the last one)
      if (i < emails.length - 1 && delayMs > 0) {
        log(`⏳ Waiting ${delayMs}ms before next email...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    } catch (error) {
      results.push({ email, success: false, error: error.message });
    }
  }
  
  const successCount = results.filter(r => r.success).length;
  log(`📊 Bulk email campaign completed: ${successCount}/${emails.length} emails sent successfully`);
  
  return results;
}

// API Controllers
const sendSingleEmail = async (req, res) => {
  try {
    const { to, subject, message, format, provider } = req.body;
    
    if (!to || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, message'
      });
    }
    
    const result = await sendEmail(to, subject, message, format, provider);
    res.json({
      success: true,
      data: result,
      message: 'Email sent successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const sendBulkEmail = async (req, res) => {
  try {
    const { emails, subject, message, format, provider, delay } = req.body;
    
    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'emails must be a non-empty array'
      });
    }
    
    if (!message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: message'
      });
    }
    
    const results = await sendBulkEmails(emails, subject, message, format, provider, delay);
    
    const successCount = results.filter(r => r.success).length;
    const failureCount = results.length - successCount;
    
    res.json({
      success: true,
      data: {
        results,
        summary: {
          total: results.length,
          successful: successCount,
          failed: failureCount,
          successRate: `${((successCount / results.length) * 100).toFixed(2)}%`
        }
      },
      message: `Bulk email campaign completed: ${successCount}/${results.length} emails sent`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const getLogs = async (req, res) => {
  try {
    if (!fs.existsSync(logPath)) {
      return res.json({
        success: true,
        data: [],
        message: 'No logs found'
      });
    }
    
    const logs = fs.readFileSync(logPath, 'utf-8')
      .split('\n')
      .filter(line => line.trim())
      .map(line => {
        const parts = line.split(' - ');
        return {
          timestamp: parts[0],
          message: parts.slice(1).join(' - ')
        };
      })
      .reverse(); // Most recent first
    
    res.json({
      success: true,
      data: logs,
      message: `Retrieved ${logs.length} log entries`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  sendEmail,
  sendBulkEmails,
  sendSingleEmail,
  sendBulkEmail,
  getLogs,
  getSmtpConfig
};
