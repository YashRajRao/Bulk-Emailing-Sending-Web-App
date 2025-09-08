📧 Bulk-Emailing-Sending-Web-App

A full-stack bulk email sending application built with React (Vite) frontend and Express.js backend.
Send emails to multiple recipients with file attachments, real-time tracking, and comprehensive error handling.

✨ Features

📧 Email Functionality
Bulk Email Sending - Send emails to up to 50 recipients at once
File Attachments - Support for image/file attachments (up to 5MB)
HTML Email Content - Rich text email descriptions
Gmail Integration - Seamless Gmail SMTP integration
Professional Formatting - Clean, branded email templates

🔒 Security & Validation
Email Validation - Real-time email format validation
Rate Limiting - 100 emails per 15 minutes (configurable)
File Size Limits - 5MB attachment limit, 10MB request limit
CORS Protection - Secure cross-origin requests
Input Sanitization - Protected against malicious inputs

📊 Analytics & Tracking
Real-time Status - Track successful and failed email deliveries
Detailed Reports - Summary statistics (total, sent, failed)
Error Logging - Comprehensive error messages and debugging
Individual Email Status - Per-email success/failure tracking

🚀 Performance Features
Fast Frontend - React with Vite for lightning-fast development
File Upload - Multer-powered file handling
Error Recovery - Graceful failure handling
Development Mode - Enhanced debugging and logging
🛠️ Tech Stack
Frontend:

React 18
Vite
HTML5 & CSS3
JavaScript ES6+
Backend:

Node.js
Express.js
Nodemailer
Multer (file uploads)
Express Rate Limit
Email Service:

Gmail SMTP
🚀 Quick Start
Prerequisites
Node.js (v16 or higher)
Gmail account with App Password
Git

Installation

Clone the repository
Bash

git clone https://github.com/yourusername/email-sender-app.git
cd email-sender-app
Install Backend Dependencies
Bash

npm install
Install Frontend Dependencies
Bash

cd frontend
npm install
cd ..
Environment Setup
Create a .env file in the root directory:
env

# Gmail Configuration
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-app-password

# Server Configuration
PORT=5001
NODE_ENV=development

# File Upload
MAX_FILE_SIZE=10mb
Start the Application
Backend (Terminal 1):

Bash

npm start
Frontend (Terminal 2):

Bash

cd frontend
npm run dev
Access the App
Frontend: http://localhost:5173
Backend API: http://localhost:5001 || 5000

📋 API Endpoints
Email Endpoints
text

POST /api/send-emails
Body (form-data):

emails (string): Comma-separated email list
subject (string): Email subject line
description (string): Email body content
image (file, optional): Attachment file

🔮 Future Enhancements

 Email templates system,
 Contact list management,
 Email scheduling,
 Analytics dashboard,
 Database integration,
 Email bounce handling,
 Multi-language support

✨ Features

🎨 Frontend Features (React + Vite)

Modern UI/UX - Clean, responsive design with smooth animations
Real-time Form Validation - Live email format checking
Drag & Drop File Upload - Intuitive file attachment interface
Progress Indicators - Loading states and progress bars
Real-time Results - Live success/failure email tracking
Responsive Design - Mobile-first, works on all devices
Error Handling - User-friendly error messages and notifications
Fast Development - Hot Module Replacement with Vite
Interactive Dashboard - Email statistics and summary cards

📧 Email Functionality
Bulk Email Sending - Send emails to up to 50 recipients at once
File Attachments - Support for image/file attachments (up to 5MB)
HTML Email Content - Rich text email descriptions
Gmail Integration - Seamless Gmail SMTP integration
Professional Formatting - Clean, branded email templates

🔒 Security & Validation
Frontend Validation - Client-side email format validation
File Type Restrictions - Image/document file filtering
File Size Limits - 5MB attachment limit, 10MB request limit
CORS Protection - Secure cross-origin requests
Input Sanitization - Protected against malicious inputs
 
<img width="1900" height="1080" alt="Email Sending Section" src="https://github.com/user-attachments/assets/dab5ef8d-5539-4fdd-af72-061ef3ff3050" />
<img width="1893" height="1080" alt="Upload Excel File Section" src="https://github.com/user-attachments/assets/2240306d-e49f-4c6f-991f-240741c905cb" />
<img width="1893" height="1080" alt="Send Email Section" src="https://github.com/user-attachments/assets/56d05c1a-b9ad-4b18-a63f-20904d785a5c" />
