# 🛡️ HackLab Practice Site

This is a deliberately vulnerable web application for practicing ethical hacking techniques. It contains multiple security vulnerabilities for educational purposes, with an improved UI and enhanced error messages for learning.

## 🚀 Features

- Modern, attractive UI with animations and gradients
- Clear vulnerability indicators and educational hints
- Enhanced error messages that reveal system information
- Responsive design for all devices

## 🛡️ Vulnerabilities Included

1. **🔐 Brute Force Attack** - Login form vulnerable to tools like Hydra
2. **💉 SQL Injection** - Multiple endpoints allow SQL injection
3. **⚠️ Cross-Site Scripting (XSS)** - Both reflected and stored XSS vulnerabilities
4. **📁 Insecure File Upload** - No file type validation
5. **📂 Directory Traversal** - Path traversal vulnerability  
6. **🔓 Authentication Bypass** - Session manipulation possibilities
7. **👁️ Information Disclosure** - Detailed error messages reveal system structure

## 📦 Setup Instructions

### Local Development
1. Install Node.js
2. Navigate to this directory: `cd /home/kali/hacking-practice-site`
3. Install dependencies: `npm install`
4. Start the application: `npm start`
5. Visit `http://localhost:3000`

### Deployment to Vercel
1. Sign up for a free Vercel account
2. Install the Vercel CLI: `npm i -g vercel`
3. Run `vercel` command in the project directory
4. Follow the prompts to deploy

## 🎯 Practice Scenarios

### Hydra Brute Force Attack
```bash
hydra -l admin -P /path/to/wordlist.txt -s 3000 -f http-form-post "/login:username=^USER^&password=^PASS^:Invalid"
```

### SQLmap for SQL Injection
```bash
sqlmap -u "http://localhost:3000/search-results?query=test" --dbs
```

### Manual Testing
- Try XSS payloads in the XSS demo form
- Attempt directory traversal with paths like `../../../etc/passwd`
- Upload PHP shells via the file upload form
- Test authentication bypass techniques on `/admin` endpoint
- Use SQL injection to extract user credentials

## 📚 Educational Approach

This app is designed to provide hands-on experience with:
- Recognizing vulnerable code patterns
- Understanding attack vectors
- Learning remediation techniques
- Ethical hacking methodologies

## 🔐 Known Credentials
- Username: `admin`, Password: `admin123`
- Username: `user1`, Password: `password123`
- Username: `hacker`, Password: `hackme`

## ⚠️ Important Warning

Never deploy this application in any production environment. All vulnerabilities are intentional and pose serious security risks. This application is for educational and authorized penetration testing purposes only.