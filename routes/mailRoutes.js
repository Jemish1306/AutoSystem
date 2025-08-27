const express = require('express');
const router = express.Router();
const mailController = require('../controllers/mailController.js');

// Email routes
router.post('/send-email', async (req, res) => {
  try {
    await mailController.sendSingleEmail(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.post('/send-bulk-email', async (req, res) => {
  try {
    await mailController.sendBulkEmail(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.get('/logs', async (req, res) => {
  try {
    await mailController.getLogs(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});



module.exports = router;
