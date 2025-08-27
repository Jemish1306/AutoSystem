# Email Automation System

A professional email automation platform with support for multiple SMTP providers, bulk email campaigns, and a user-friendly web interface.

## 🚀 Features

- **Multiple SMTP Providers**: Gmail, Outlook, SendGrid, and custom SMTP
- **Bulk Email Campaigns**: Send emails to multiple recipients with customizable delays
- **Web Interface**: User-friendly dashboard for managing email campaigns
- **Professional Templates**: Beautiful HTML email templates
- **Detailed Logging**: Track email delivery status and campaign analytics
- **File Upload Support**: Load recipient lists from JSON files
- **API Endpoints**: RESTful API for integration with other systems

## 📦 Installation

1. **Clone or download the project**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Fill in your SMTP credentials

4. **Start the server**:
   ```bash
   npm start
   ```

5. **Access the web interface**:
   - Open your browser to `http://localhost:3000`

## ⚙️ Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3000

# Default SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com

# Gmail Configuration (for Gmail provider)
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-app-password

# Outlook Configuration (for Outlook provider)
OUTLOOK_USER=your-email@outlook.com
OUTLOOK_PASS=your-password

# SendGrid Configuration (for SendGrid provider)
SENDGRID_API_KEY=your-sendgrid-api-key
SENDGRID_FROM=your-verified-sender@example.com

# Email Settings
DELAY_MS=1000
MAX_RETRIES=3
```

### SMTP Provider Setup

#### Gmail
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `GMAIL_PASS`

#### Outlook
1. Use your Outlook email and password
2. Or use OAuth2 for better security

#### SendGrid
1. Create a SendGrid account
2. Generate an API key
3. Verify your sender email

## 🖥️ Usage

### Web Interface

1. **Single Email**: Send individual emails with custom subject and content
2. **Bulk Email**: Send emails to multiple recipients
3. **File Upload**: Upload a JSON file with recipient list
4. **Logs**: View detailed email delivery logs

### Command Line

**Backend Mode** (test emails):
```bash
node backend-mode.js
```

**User Mode** (bulk emails from JSON file):
```bash
node user-mode.js
```

### API Endpoints

#### Send Single Email
```http
POST /api/send-email
Content-Type: application/json

{
  "to": "recipient@example.com",
  "subject": "Test Email",
  "message": "Hello World!",
  "format": "html",
  "provider": "gmail"
}
```

#### Send Bulk Email
```http
POST /api/send-bulk-email
Content-Type: application/json

{
  "emails": ["email1@example.com", "email2@example.com"],
  "subject": "Bulk Email",
  "message": "Hello everyone!",
  "format": "html",
  "provider": "gmail",
  "delay": 1000
}
```

#### Get Logs
```http
GET /api/logs
```

## 📁 File Structure

```
email-automation/
├── config/
│   └── smtpConfig.js        # SMTP configuration
├── controllers/
│   └── mailController.js    # Email handling logic
├── data/
│   └── emails.json          # Recipient email list
├── Frontend/
│   └── index.html           # Web interface
├── logs/
│   └── mail-log.txt         # Email delivery logs
├── templates/
│   └── template.html        # Email template
├── backend-mode.js          # Internal testing mode
├── user-mode.js             # Bulk email mode
├── server.js                # Express server
├── package.json             # Dependencies
└── .env.example             # Environment variables template
```

## 📊 Email List Format

The `data/emails.json` file should contain an array of email objects:

```json
[
  { "to": "user1@example.com" },
  { "to": "user2@example.com" },
  { "to": "user3@example.com" }
]
```

## 🔒 Security Best Practices

1. **Never commit `.env` files** to version control
2. **Use App Passwords** instead of account passwords
3. **Enable 2FA** on email accounts
4. **Implement rate limiting** for production use
5. **Validate email addresses** before sending
6. **Monitor sending limits** to avoid being blocked

## 🚨 Troubleshooting

### Common Issues

1. **Authentication Failed**:
   - Check SMTP credentials
   - Use App Passwords for Gmail
   - Verify account settings

2. **Emails Not Sending**:
   - Check internet connection
   - Verify SMTP server settings
   - Check logs for error messages

3. **Rate Limiting**:
   - Increase delay between emails
   - Use different SMTP providers
   - Implement proper rate limiting

### Log Analysis

Check `logs/mail-log.txt` for detailed information about:
- Email delivery status
- Error messages
- Timestamp information
- Provider-specific issues

## 📈 Scaling

For high-volume email campaigns:

1. **Use Professional Email Services**: SendGrid, Mailgun, AWS SES
2. **Implement Queuing**: Redis or database-based job queues
3. **Load Balancing**: Multiple server instances
4. **Database Integration**: Store email lists and campaign data
5. **Analytics**: Track open rates, click rates, etc.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Check the troubleshooting section
- Review the logs
- Create an issue on GitHub

---

**Happy Email Automation! 📧🚀**
