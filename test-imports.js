// Test the mailController import
try {
  const mailController = require("./controllers/mailController");
  console.log("✅ MailController imported successfully");
  console.log("📋 Available functions:", Object.keys(mailController));
  console.log("🔍 sendSingleEmail type:", typeof mailController.sendSingleEmail);
  console.log("🔍 sendBulkEmail type:", typeof mailController.sendBulkEmail);
  console.log("🔍 getLogs type:", typeof mailController.getLogs);
} catch (error) {
  console.error("❌ Error importing mailController:", error.message);
  console.error("📋 Stack trace:", error.stack);
}

// Test the config import
try {
  const { smtpConfig } = require("./config/smtpConfig");
  console.log("✅ SMTP Config imported successfully");
  console.log("📋 Available providers:", Object.keys(smtpConfig));
} catch (error) {
  console.error("❌ Error importing smtpConfig:", error.message);
}
