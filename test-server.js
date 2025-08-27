// Simple test for email automation system
const express = require('express');
const cors = require('cors');

console.log('🚀 Starting Email Automation System...');

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Email Automation System is running!',
    status: 'active',
    timestamp: new Date().toISOString()
  });
});

// Basic email test route
app.post('/test-email', (req, res) => {
  console.log('📧 Email test endpoint called');
  res.json({
    success: true,
    message: 'Email system is ready for testing'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Email Automation Server running on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
  console.log(`📧 Ready to send emails!`);
});

module.exports = app;
