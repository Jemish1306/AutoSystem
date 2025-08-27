
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const mailController = require("./controllers/mailController.js");
const mailRoutes = require('./routes/mailRoutes.js');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cors({ origin: '*' }));    
app.set('trust proxy', true);

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'Frontend')));

// API Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Frontend', 'index.html'));
});

// ...existing code...

// API Routes

app.use('/api', mailRoutes);

// ...existing code...

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Email Automation Server started on port ${PORT}`);
  console.log(`📧 API available at http://localhost:${PORT}/api`);
  console.log(`🌐 Web interface at http://localhost:${PORT}`);
});

module.exports = app;
