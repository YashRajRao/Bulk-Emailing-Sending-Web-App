const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const router = express.Router();

// Try different import methods
let nodemailer;
let createTransporter;

try {
  // Method 1: Direct require
  nodemailer = require('nodemailer');
  createTransporter = nodemailer.createTransporter;
  console.log('✅ Method 1 worked: nodemailer imported');
} catch (error) {
  console.log('❌ Method 1 failed:', error.message);
  
  try {
    // Method 2: Destructured import
    const { createTransporter: ct } = require('nodemailer');
    createTransporter = ct;
    console.log('✅ Method 2 worked: destructured import');
  } catch (error2) {
    console.log('❌ Method 2 failed:', error2.message);
    
    try {
      // Method 3: Dynamic import
      nodemailer = require('nodemailer');
      createTransporter = eval('nodemailer.createTransporter');
      console.log('✅ Method 3 worked: dynamic access');
    } catch (error3) {
      console.log('❌ All methods failed');
    }
  }
}

// Create uploads directory
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Route
router.post('/send-emails', upload.single('image'), async (req, res) => {
  try {
    console.log('=== Route called ===');
    console.log('createTransporter available?', typeof createTransporter);
    
    if (!createTransporter || typeof createTransporter !== 'function') {
      throw new Error(`Nodemailer createTransporter not available. Type: ${typeof createTransporter}`);
    }

    const { emails, subject, description } = req.body;
    
    if (!emails || !subject || !description) {
      return res.status(400).json({ 
        message: 'All fields are required',
        success: [], failed: [] 
      });
    }
    
    const emailList = emails.split(',').map(e => e.trim()).filter(e => e);
    
    if (emailList.length === 0) {
      return res.status(400).json({ 
        message: 'Please provide at least one email',
        success: [], failed: [] 
      });
    }
    
    if (emailList.length > 50) {
      return res.status(400).json({ 
        message: 'Maximum 50 emails allowed',
        success: [], failed: [] 
      });
    }
    
    const imagePath = req.file ? req.file.path : null;
    let success = [];
    let failed = [];

    // Create transporter
    console.log('Creating transporter...');
    const transporter = createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'yourgmail@gmail.com',
        pass: process.env.GMAIL_PASS || 'yourapppassword'
      }
    });
    console.log('Transporter created successfully');

    // Send emails
    for (let email of emailList) {
      if (!isValidEmail(email)) {
        failed.push({ email, error: 'Invalid email format' });
        continue;
      }
      
      let mailOptions = {
        from: `"Email Sender App" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: subject,
        html: `<p>${description}</p>`
      };
      
      if (imagePath) {
        mailOptions.attachments = [{
          filename: req.file.originalname,
          path: imagePath
        }];
      }
      
      try {
        await transporter.sendMail(mailOptions);
        success.push(email);
        console.log(`✅ Email sent to: ${email}`);
      } catch (error) {
        failed.push({ email, error: error.message });
        console.log(`❌ Failed to send to ${email}:`, error.message);
      }
    }

    res.json({
      message: 'Email sending process completed!',
      success,
      failed,
      summary: {
        total: emailList.length,
        sent: success.length,
        failed: failed.length
      }
    });

  } catch (error) {
    console.error('❌ Server error:', error);
    res.status(500).json({ 
      message: 'Server error: ' + error.message,
      success: [], failed: [] 
    });
  }
});

module.exports = router;