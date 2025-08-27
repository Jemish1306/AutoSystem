const fs = require("fs");
const { sendEmail } = require("./controllers/mailController");
const { smtpConfig } = require("./config/smtpConfig");

// Internal testing emails
const internalEmails = [
  "test1@domain.com",
  "test2@domain.com",
  "test3@domain.com",
];

async function runBackendMode() {
  console.log("Starting Backend Email Mode");
  console.log(` Sending emails to ${internalEmails.length} internal recipients`);
  
  const subject = "Test Email - Backend Mode";
  const message = `
    <h2>Backend Email Test</h2>
    <p>This is a test email sent from backend mode.</p>
    <p>Timestamp: ${new Date().toISOString()}</p>
    <p>Best regards,<br>Email Automation System</p>
  `;
  
  for (const email of internalEmails) {
    try {
      await sendEmail(email, subject, message, 'html', 'default');
      await new Promise((resolve) => setTimeout(resolve, smtpConfig.delayMs));
    } catch (error) {
      console.error(`Failed to send email to ${email}:`, error.message);
    }
  }
  
  console.log(" Backend email mode completed");
}

// Run if called directly
if (require.main === module) {
  runBackendMode()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error("❌ Backend mode failed:", error);
      process.exit(1);
    });
}

module.exports = { runBackendMode };
