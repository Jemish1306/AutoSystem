const fs = require("fs");
const { sendBulkEmails } = require("./controllers/mailController");
const { smtpConfig } = require("./config/smtpConfig");

async function runUserMode() {
  console.log("🚀 Starting User Email Mode");
  
  // Read recipients from emails.json
  if (!fs.existsSync("./data/emails.json")) {
    console.error("❌ emails.json file not found in data directory");
    process.exit(1);
  }
  
  const recipientsData = JSON.parse(fs.readFileSync("./data/emails.json", "utf-8"));
  const emails = recipientsData.map(item => item.to || item.email).filter(Boolean);
  
  if (emails.length === 0) {
    console.error("❌ No valid email addresses found in emails.json");
    process.exit(1);
  }
  
  console.log(`📧 Found ${emails.length} recipients`);
  
  const subject = "Newsletter - User Mode";
  const message = `
    <h2>Welcome to Our Newsletter!</h2>
    <p>Thank you for subscribing to our newsletter.</p>
    <p>This email was sent as part of our automated email campaign.</p>
    <p>If you received this email by mistake, please ignore it.</p>
    <hr>
    <p><small>Sent on: ${new Date().toLocaleString()}</small></p>
  `;
  
  try {
    const results = await sendBulkEmails(emails, subject, message, 'html', 'default');
    
    const successCount = results.filter(r => r.success).length;
    const failureCount = results.length - successCount;
    
    console.log("📊 Campaign Summary:");
    console.log(`   ✅ Successful: ${successCount}`);
    console.log(`   ❌ Failed: ${failureCount}`);
    console.log(`   📈 Success Rate: ${((successCount / results.length) * 100).toFixed(2)}%`);
    
  } catch (error) {
    console.error("❌ User mode failed:", error.message);
    process.exit(1);
  }
  
  console.log("✅ User email mode completed");
}

// Run if called directly
if (require.main === module) {
  runUserMode()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error("❌ User mode failed:", error);
      process.exit(1);
    });
}

module.exports = { runUserMode };
