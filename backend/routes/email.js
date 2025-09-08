
const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const XLSX = require('xlsx');
const nodemailer = require('nodemailer');
const router = express.Router();

// ✅ Gmail daily limit tracker
let dailyEmailCount = 0;
let lastResetDate = new Date().toDateString();

// ✅ Rate limiting map
const rateLimitMap = new Map();

// Reset daily count
function resetDailyCountIfNeeded() {
  const today = new Date().toDateString();
  if (lastResetDate !== today) {
    dailyEmailCount = 0;
    lastResetDate = today;
    console.log('📅 Daily email count reset');
  }
}

// ✅ Enhanced Gmail credentials validation
function validateGmailCredentials() {
  const emailUser = process.env.GMAIL_USER || process.env.EMAIL_USER;
  const emailPass = process.env.GMAIL_PASS || process.env.EMAIL_PASS;
  
  if (!emailUser) {
    throw new Error('EMAIL_USER/GMAIL_USER not set in environment variables');
  }
  if (!emailPass) {
    throw new Error('EMAIL_PASS/GMAIL_PASS not set in environment variables');
  }
  if (!emailUser.includes('@gmail.com')) {
    throw new Error('Email must be a Gmail address');
  }
  if (emailPass.length < 16) {
    console.warn(' Email password seems short. Use App Password (16 characters)');
  }
  
  return { emailUser, emailPass };
}

// Create uploads directory
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// ✅ Request logging middleware
router.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const origin = req.headers.origin || 'unknown';
  const userAgent = req.headers['user-agent'] || 'unknown';
  
  console.log(`📨 [${timestamp}] ${req.method} ${req.path}`);
  console.log(`   Origin: ${origin}`);
  console.log(`   User-Agent: ${userAgent.substring(0, 100)}...`);
  
  // Add CORS headers for responsive mode
  res.header('Access-Control-Allow-Origin', origin);
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization,Accept,X-Requested-With,Origin');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

// ✅ Rate limiting middleware for email endpoints
const rateLimitMiddleware = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const max = 10; // 10 requests per minute (increased for development)
  
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return next();
  }
  
  const record = rateLimitMap.get(ip);
  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + windowMs;
    return next();
  }
  
  if (record.count >= max) {
    console.log(` Rate limit exceeded for IP: ${ip}`);
    return res.status(429).json({
      message: 'Too many requests. Please wait a minute before trying again.',
      success: false,
      retryAfter: Math.ceil((record.resetTime - now) / 1000)
    });
  }
  
  record.count++;
  next();
};

// Regular file upload for attachments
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
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB for attachments
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp',
      'application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('File type not allowed. Only images, PDF, and Word documents are supported.'), false);
    }
  }
});

// Excel file upload for email import
const uploadExcel = multer({ 
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, 'excel-' + uniqueSuffix + path.extname(file.originalname));
    }
  }),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.xlsx', '.xls', '.csv'];
    const fileExt = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(fileExt)) {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files (.xlsx, .xls, .csv) are allowed!'), false);
    }
  }
});

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ✅ Sanitize input function
function sanitizeInput(input) {
  if (!input) return '';
  return input
    .replace(/<script.*?>.*?<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim();
}

// ✅ Validate Excel file content
function validateExcelFile(filePath) {
  try {
    const stats = fs.statSync(filePath);
    if (stats.size > 50 * 1024 * 1024) { // 50MB
      throw new Error('Excel file too large');
    }
    const workbook = XLSX.readFile(filePath);
    return workbook.SheetNames.length > 0;
  } catch (error) {
    return false;
  }
}

// ✅ Enhanced Gmail transporter with flexible env vars
function createGmailTransporter() {
  const { emailUser, emailPass } = validateGmailCredentials();
  
  const configs = [
    {
      name: 'Gmail Service (587)',
      config: {
        service: 'gmail',
        port: 587,
        secure: false,
        auth: {
          user: emailUser,
          pass: emailPass
        },
        tls: {
          rejectUnauthorized: false
        }
      }
    },
    {
      name: 'Gmail SMTP (465)',
      config: {
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: emailUser,
          pass: emailPass
        },
        tls: {
          rejectUnauthorized: false
        }
      }
    },
    {
      name: 'Gmail SMTP (587)',
      config: {
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: emailUser,
          pass: emailPass
        },
        tls: {
          rejectUnauthorized: false
        }
      }
    }
  ];
  
  return { configs, emailUser };
}

// Test transporter connection
async function testTransporter(transporter, configName) {
  try {
    await transporter.verify();
    console.log(` ${configName} - Connection successful!`);
    return true;
  } catch (error) {
    console.log(` ${configName} - Failed:`, error.message);
    return false;
  }
}

// ✅ Email sending with retry logic
async function sendEmailWithRetry(transporter, mailOptions, maxRetries = 3) {
  let retries = maxRetries;
  
  while (retries > 0) {
    try {
      const result = await transporter.sendMail(mailOptions);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      retries--;
      if (retries === 0) {
        return { success: false, error: error.message };
      }
      console.log(` Retrying... ${retries} attempts left`);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
}

// ✅ Enhanced Health Check
router.get('/health', (req, res) => {
  resetDailyCountIfNeeded();
  
  try {
    const { emailUser } = validateGmailCredentials();
    
    res.json({ 
      status: 'Email service running',
      timestamp: new Date().toISOString(),
      gmail: {
        configured: true,
        user: emailUser.replace(/(.{3}).*@/, '$1***@') // Mask email for security
      },
      dailyUsage: {
        sent: dailyEmailCount,
        remaining: Math.max(0, 450 - dailyEmailCount),
        resetDate: lastResetDate
      },
      server: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        platform: process.platform
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'Email service error',
      timestamp: new Date().toISOString(),
      gmail: {
        configured: false,
        error: error.message
      }
    });
  }
});

// ✅ Shared email sending logic
async function handleEmailSending(req, res) {
  const startTime = Date.now();
  
  try {
    resetDailyCountIfNeeded();
    
    const { emails, subject, description } = req.body;
    const origin = req.headers.origin || 'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    
    console.log(`Email sending request from ${origin}`);
    console.log(`   Responsive mode: ${userAgent.includes('Chrome') && origin.includes('localhost') ? 'Possible' : 'No'}`);
    
    // ✅ Sanitize inputs
    const sanitizedSubject = sanitizeInput(subject);
    const sanitizedDescription = sanitizeInput(description);
    
    // Validation
    if (!emails || !sanitizedSubject || !sanitizedDescription) {
      return res.status(400).json({ 
        message: 'All fields (emails, subject, description) are required',
        success: [], failed: [] 
      });
    }

    // ✅ Validate Gmail credentials
    let emailUser;
    try {
      const credentials = validateGmailCredentials();
      emailUser = credentials.emailUser;
    } catch (error) {
      return res.status(500).json({ 
        message: error.message,
        success: [], failed: [],
        troubleshooting: [
          'Set EMAIL_USER or GMAIL_USER in .env file',
          'Set EMAIL_PASS or GMAIL_PASS in .env file',
          'Use Gmail App Password (16 characters)',
          'Enable 2-Step Verification in Gmail'
        ]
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
        message: 'Maximum 50 emails allowed per batch',
        success: [], failed: [] 
      });
    }

    // ✅ Check daily limit
    if (dailyEmailCount + emailList.length > 450) {
      return res.status(400).json({
        message: `Daily email limit would be exceeded. You can send ${450 - dailyEmailCount} more emails today.`,
        success: [], failed: [],
        dailyUsage: {
          sent: dailyEmailCount,
          remaining: 450 - dailyEmailCount,
          requested: emailList.length
        }
      });
    }
    
    const imagePath = req.file ? req.file.path : null;
    let success = [];
    let failed = [];

    // Create transporter with fallback options
    const { configs } = createGmailTransporter();
    let workingTransporter = null;

    console.log(' Testing Gmail configurations...');
    
    // Try each configuration until one works
    for (let i = 0; i < configs.length; i++) {
      const { name, config } = configs[i];
      console.log(`🧪 Testing ${name}...`);
      
      const transporter = nodemailer.createTransport(config);
      
      if (await testTransporter(transporter, name)) {
        workingTransporter = transporter;
        console.log(` Using ${name} for sending emails`);
        break;
      }
    }

    // If no configuration worked
    if (!workingTransporter) {
      console.error(' All Gmail configurations failed!');
      return res.status(500).json({ 
        message: 'Gmail connection failed. Please check your Gmail credentials and internet connection.',
        success: [], failed: [],
        troubleshooting: [
          'Verify EMAIL_USER and EMAIL_PASS in .env file',
          'Use App Password from Google Account settings',
          'Enable 2-Step Verification in Gmail',
          'Check internet connection',
          'Visit: https://myaccount.google.com/apppasswords'
        ]
      });
    }

    console.log(` Sending emails to ${emailList.length} recipients`);

    // ✅ Send emails with progress tracking
    for (let i = 0; i < emailList.length; i++) {
      const email = emailList[i];
      
      if (!isValidEmail(email)) {
        failed.push({ email, error: 'Invalid email format' });
        continue;
      }
      
      let mailOptions = {
        from: `"${process.env.SENDER_NAME || 'Yash Raj Rao'}" <${emailUser}>`,
        to: email,
        subject: sanitizedSubject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
              <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">
                ${sanitizedSubject}
              </h2>
              <div style="background: white; padding: 20px; border-radius: 6px; margin: 15px 0;">
                <p style="color: #666; line-height: 1.6; margin: 0;">${sanitizedDescription.replace(/\n/g, '<br>')}</p>
              </div>
              <hr style="border: 1px solid #eee; margin: 20px 0;">
              <p style="color: #999; font-size: 13px; margin: 0;">
                Sent on ${new Date().toLocaleDateString()} 
              </p>
            </div>
          </div>
        `
      };
      
      if (imagePath) {
        mailOptions.attachments = [{
          filename: req.file.originalname,
          path: imagePath,
          contentType: req.file.mimetype
        }];
      }
      
      // ✅ Use retry logic
      const result = await sendEmailWithRetry(workingTransporter, mailOptions);
      
      if (result.success) {
        success.push(email);
        dailyEmailCount++;
        console.log(` Email sent to: ${email} (${i + 1}/${emailList.length}) - ID: ${result.messageId}`);
      } else {
        failed.push({ email, error: result.error });
        console.log(` Failed to send to ${email}: ${result.error}`);
      }
      
      // ✅ Delay for Gmail safety
      if (i < emailList.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    // ✅ Clean up attachment file
    if (imagePath) {
      setTimeout(() => {
        fs.unlink(imagePath, (err) => {
          if (err) console.error('Failed to delete attachment:', err);
          else console.log('Attachment file cleaned up');
        });
      }, 5000);
    }

    const processingTime = Date.now() - startTime;
    console.log(` Results: ${success.length} sent, ${failed.length} failed in ${processingTime}ms`);

    res.json({
      message: 'Email sending process completed!',
      success,
      failed,
      summary: {
        total: emailList.length,
        sent: success.length,
        failed: failed.length,
        processingTime: processingTime
      },
      dailyUsage: {
        totalSentToday: dailyEmailCount,
        remaining: Math.max(0, 450 - dailyEmailCount)
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error(' Server error:', {
      message: error.message,
      stack: error.stack,
      origin: req.headers.origin,
      userAgent: req.headers['user-agent']
    });
    
    res.status(500).json({ 
      message: 'An unexpected error occurred. Please try again.',
      success: [], failed: [],
      error: process.env.NODE_ENV === 'development' ? error.message : 'Server error'
    });
  }
}

// ✅ Original endpoint
router.post('/send-emails', rateLimitMiddleware, upload.single('image'), handleEmailSending);

// ✅ NEW: Compatible endpoint for frontend
router.post('/send-email', rateLimitMiddleware, upload.single('image'), handleEmailSending);

// Excel upload route
router.post('/upload-excel', uploadExcel.single('excelFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        message: 'Please upload an Excel file',
        emails: [],
        success: false
      });
    }

    if (!validateExcelFile(req.file.path)) {
      fs.unlink(req.file.path, () => {});
      return res.status(400).json({
        message: 'Invalid Excel file or file too large (max 50MB)',
        emails: [],
        success: false
      });
    }

    console.log('Processing Excel file:', req.file.originalname);

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    
    let allEmails = [];
    let validEmails = [];
    let invalidEmails = [];

    jsonData.forEach((row, rowIndex) => {
      if (Array.isArray(row)) {
        row.forEach((cell, colIndex) => {
          if (cell && typeof cell === 'string') {
            const cleanCell = cell.trim().toLowerCase();
            
            if (isValidEmail(cleanCell)) {
              allEmails.push(cleanCell);
            } else if (cleanCell.includes('@')) {
              const emailMatch = cleanCell.match(/[\w\.-]+@[\w\.-]+\.\w+/);
              if (emailMatch) {
                allEmails.push(emailMatch[0]);
              } else {
                invalidEmails.push(cleanCell);
              }
            }
          }
        });
      }
    });

    const uniqueEmails = [...new Set(allEmails)];
    
    uniqueEmails.forEach(email => {
      if (isValidEmail(email)) {
        validEmails.push(email);
      } else {
        invalidEmails.push(email);
      }
    });

    fs.unlink(req.file.path, (err) => {
      if (err) console.error('Failed to delete Excel file:', err);
      else console.log('Excel file cleaned up');
    });

    console.log(`✅ Processed: ${validEmails.length} valid, ${invalidEmails.length} invalid`);

    res.json({
      message: `Extracted ${validEmails.length} valid emails from Excel`,
      emails: validEmails,
      invalid: invalidEmails,
      summary: {
        total: allEmails.length,
        valid: validEmails.length,
        invalid: invalidEmails.length,
        duplicatesRemoved: allEmails.length - uniqueEmails.length
      },
      success: true
    });

  } catch (error) {
    console.error('Excel parsing error:', error);
    
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Failed to delete file on error:', err);
      });
    }
    
    res.status(500).json({ 
      message: 'Error reading Excel file. Please check file format.',
      emails: [],
      success: false
    });
  }
});

// Download email template
router.get('/download-email-template', (req, res) => {
  try {
    const sampleEmails = [
      ['Email Addresses'],
      ['john@example.com'],
      ['jane@test.com'],
      ['mike@company.com'],
      ['admin@business.org'],
      ['user@domain.com']
    ];
    
    const ws = XLSX.utils.aoa_to_sheet(sampleEmails);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Email List');
    
    ws['!cols'] = [{ width: 25 }];
    
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    
    res.setHeader('Content-Disposition', 'attachment; filename="email-list-template.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
    
    console.log('📥 Email template downloaded');
  } catch (error) {
    console.error('Template generation error:', error);
    res.status(500).json({ message: 'Error creating template' });
  }
});

// Test Gmail connection route
router.get('/test-gmail', async (req, res) => {
  try {
    let emailUser;
    try {
      const credentials = validateGmailCredentials();
      emailUser = credentials.emailUser;
    } catch (error) {
      return res.json({
        success: false,
        message: error.message
      });
    }

    const { configs } = createGmailTransporter();
    const results = [];

    for (let i = 0; i < configs.length; i++) {
      const { name, config } = configs[i];
      const transporter = nodemailer.createTransport(config);
      const success = await testTransporter(transporter, name);
      results.push({ name, success });
    }

    const anySuccess = results.some(r => r.success);

    res.json({
      success: anySuccess,
      message: anySuccess ? 'Gmail connection successful!' : 'All Gmail configurations failed',
      results,
      user: emailUser.replace(/(.{3}).*@/, '$1***@'),
      dailyUsage: {
        sent: dailyEmailCount,
        remaining: Math.max(0, 450 - dailyEmailCount)
      },
      troubleshooting: anySuccess ? null : [
        'Check EMAIL_USER and EMAIL_PASS in .env file',
        'Use App Password from Google Account settings',
        'Enable 2-Step Verification in Gmail',
        'Visit: https://myaccount.google.com/apppasswords'
      ]
    });

  } catch (error) {
    res.json({
      success: false,
      message: 'Error testing Gmail connection',
      error: error.message
    });
  }
});

// ✅ Get daily usage stats
router.get('/daily-stats', (req, res) => {
  resetDailyCountIfNeeded();
  res.json({
    dailyUsage: {
      sent: dailyEmailCount,
      remaining: Math.max(0, 450 - dailyEmailCount),
      resetDate: lastResetDate
    },
    timestamp: new Date().toISOString()
  });
});

// ✅ Enhanced Multer error handling
router.use((error, req, res, next) => {
  console.error('Router error:', error);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        message: 'File size too large. Maximum allowed: 5MB for attachments, 20MB for Excel files.',
        success: false
      });
    }
  }
  
  if (error.message.includes('Only Excel files')) {
    return res.status(400).json({
      message: 'Invalid file format. Please upload .xlsx, .xls, or .csv files only.',
      success: false
    });
  }

  if (error.message.includes('File type not allowed')) {
    return res.status(400).json({
      message: error.message,
      success: false
    });
  }
  
  res.status(500).json({
    message: 'Server error occurred',
    success: false
  });
});

module.exports = router;