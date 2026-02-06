const express = require('express');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');
const session = require('express-session');
const app = express();

// Set up multer for file uploads (insecure setup for practice)
const upload = multer({ 
  dest: 'uploads/',
  // Allow all file types for vulnerability practice
  fileFilter: (req, file, cb) => {
    // No filtering - allow everything for vulnerability purposes
    cb(null, true);
  }
});

// Set up session middleware
app.use(session({
  secret: 'vulnerable-secret-key', // Hardcoded and predictable
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // Insecure: not requiring HTTPS
}));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files
app.use('/public', express.static(path.join(__dirname, 'public')));

// Enhanced error logging for educational purposes
process.on('uncaughtException', (err) => {
  console.error('Unhandled Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Create in-memory SQLite database
const db = new sqlite3.Database(':memory:');

// Initialize database schema
db.serialize(() => {
  // Users table with known vulnerable credentials
  db.run(`CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    email TEXT,
    role TEXT DEFAULT 'user'
  )`);

  // Insert sample users
  const stmt = db.prepare("INSERT INTO users VALUES (?, ?, ?, ?, ?)");
  stmt.run(1, 'admin', 'admin123', 'admin@vulnerable-site.com', 'admin');
  stmt.run(2, 'user1', 'password123', 'user1@example.com', 'user');
  stmt.run(3, 'hacker', 'hackme', 'hacker@test.com', 'user');
  stmt.finalize();

  // Create posts table
  db.run(`CREATE TABLE posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    author TEXT
  )`);

  // Insert sample posts
  const postStmt = db.prepare("INSERT INTO posts VALUES (?, ?, ?, ?)");
  postStmt.run(1, 'Welcome to Vulnerable Site', 'This is a test application with intentional vulnerabilities for educational purposes.', 'admin');
  postStmt.run(2, 'Practice Makes Perfect', 'Use tools like Hydra, SQLmap, Nmap to practice ethical hacking techniques.', 'admin');
  postStmt.run(3, 'Security Testing Guide', 'Test your skills against these vulnerabilities: SQLi, XSS, Auth bypass, etc.', 'admin');
  postStmt.finalize();
});

// Routes
// Home page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <header>
            <div class="container">
                <h1>🛡️ HackLab Practice Site</h1>
                <p>Intentionally Vulnerable Web Application</p>
            </div>
        </header>

        <div class="container">
            <div class="dashboard">
                <div class="card welcome-card">
                    <h2>Welcome to the Practice Grounds</h2>
                    <p>This is a deliberately vulnerable website for practicing ethical hacking techniques.</p>
                    <p>Test your skills against realistic security vulnerabilities in a safe environment.</p>
                </div>

                <div class="card navigation">
                    <h3>🎯 Navigation</h3>
                    <div class="nav-links">
                        <a href="/" class="nav-btn">🏠 Home</a>
                        <a href="/login" class="nav-btn">🔐 Login</a>
                        <a href="/register" class="nav-btn">📝 Register</a>
                        <a href="/posts" class="nav-btn">📄 Posts</a>
                        <a href="/search" class="nav-btn">🔍 Search</a>
                        <a href="/xss" class="nav-btn">💥 XSS</a>
                        <a href="/upload" class="nav-btn">📤 Upload</a>
                        <a href="/admin" class="nav-btn">🔑 Admin</a>
                    </div>
                </div>

                <div class="card challenges">
                    <h3>🛡️ Vulnerability Challenges</h3>
                    <ul>
                        <li>🔐 <strong>Login Brute Force</strong> - Use Hydra to crack passwords</li>
                        <li>💉 <strong>SQL Injection</strong> - Exploit database queries</li>
                        <li>⚠️ <strong>Cross-Site Scripting (XSS)</strong> - Inject malicious scripts</li>
                        <li>📁 <strong>Insecure File Upload</strong> - Upload malicious files</li>
                        <li>📂 <strong>Directory Traversal</strong> - Access restricted files</li>
                        <li>🔓 <strong>Authentication Bypass</strong> - Gain unauthorized access</li>
                    </ul>
                </div>
            </div>
        </div>

        <footer>
            <p>⚠️ For educational purposes only ⚠️</p>
        </footer>
    </body>
    </html>
  `);
});

// Login page
app.get('/login', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>🔒 Login - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>🔐 Secure Login Portal</h1>
                <div class="vulnerability-note">
                    <strong>⚠️ Vulnerability Alert:</strong> This login form is susceptible to brute force attacks. 
                    Use tools like Hydra to practice password cracking techniques.
                </div>
                <form method="POST" action="/login">
                    <label for="username">Username:</label>
                    <input type="text" id="username" name="username" required>
                    
                    <label for="password">Password:</label>
                    <input type="password" id="password" name="password" required>
                    
                    <button type="submit">Login 🔐</button>
                </form>
                <p><a href="/">← Back to Home</a> | <a href="/register">Sign Up 📝</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// Register page
app.get('/register', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>📝 Register - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>📝 Create Account</h1>
                <div class="vulnerability-note">
                    <strong>⚠️ Vulnerability Alert:</strong> This registration form is susceptible to SQL injection in the email field. 
                    The email field is directly inserted into the database without sanitization.
                </div>
                <form method="POST" action="/register">
                    <label for="username">Username:</label>
                    <input type="text" id="username" name="username" required>
                    
                    <label for="password">Password:</label>
                    <input type="password" id="password" name="password" required>
                    
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required>
                    
                    <button type="submit">Register 📝</button>
                </form>
                <p><a href="/">← Back to Home</a> | <a href="/login">Login 🔐</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// Posts page
app.get('/posts', (req, res) => {
  db.all('SELECT * FROM posts', [], (err, rows) => {
    if (err) {
      res.status(500).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Error - HackLab Practice Site</title>
            <link rel="stylesheet" href="/public/style.css">
        </head>
        <body>
            <div class="container">
                <div class="error">
                    <h1>❌ Database Error</h1>
                    <p>Something went wrong while retrieving posts:</p>
                    <p><code>${err.message}</code></p>
                    <p>This error message reveals sensitive information about the database structure!</p>
                </div>
                <p><a href="/">← Back to Home</a></p>
            </div>
        </body>
        </html>
      `);
      return;
    }

    let postsHtml = '<h2>All Posts</h2>';
    if (rows.length > 0) {
      rows.forEach(row => {
        postsHtml += `<div class="post">
          <h3>${row.title}</h3>
          <p>${row.content}</p>
          <p><em>Author: ${row.author}</em></p>
        </div>`;
      });
    } else {
      postsHtml += '<p>No posts found.</p>';
    }

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>📄 Posts - HackLab Practice Site</title>
          <link rel="stylesheet" href="/public/style.css">
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
      </head>
      <body>
          <div class="container">
              <div class="card">
                  <h1>📄 All Posts</h1>
                  <div class="vulnerability-note">
                      <strong>ℹ️ Information:</strong> This page retrieves all posts from the database without any access restrictions.
                  </div>
                  ${postsHtml}
                  <p><a href="/">← Back to Home</a></p>
              </div>
          </div>
      </body>
      </html>
    `);
  });
});

// Search page with SQL injection vulnerability
app.get('/search', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>🔍 Search - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>🔍 Search Posts</h1>
                <div class="vulnerability-note">
                    <strong>⚠️ Vulnerability Alert:</strong> This search functionality is vulnerable to SQL injection. 
                    The query parameter is directly concatenated into the SQL statement without sanitization.
                </div>
                <form method="GET" action="/search-results">
                    <label for="query">Search Query:</label>
                    <input type="text" id="query" name="query" placeholder="Enter search term (try SQL injection!)" required>
                    <button type="submit">🔍 Search</button>
                </form>
                <p><a href="/">← Back to Home</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// Search results with SQL injection vulnerability
app.get('/search-results', (req, res) => {
  const query = req.query.query || '';
  
  // VULNERABLE TO SQL INJECTION - directly inserting user input
  const sqlQuery = `SELECT * FROM posts WHERE title LIKE '%${query}%' OR content LIKE '%${query}%'`;
  
  db.all(sqlQuery, [], (err, rows) => {
    if (err) {
      // Exposing detailed error information - another vulnerability
      res.status(500).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>❌ Error - SQL Injection Practice</title>
            <link rel="stylesheet" href="/public/style.css">
        </head>
        <body>
            <div class="container">
                <div class="error">
                    <h1>❌ SQL Injection Detected!</h1>
                    <p>The SQL query caused an error:</p>
                    <p><code>${err.message}</code></p>
                    <p>Query attempted: <code>${sqlQuery}</code></p>
                    <p>This reveals the underlying database structure and SQL syntax!</p>
                </div>
                <p><a href="/search">← Back to Search</a> | <a href="/">Home</a></p>
            </div>
        </body>
        </html>
      `);
      return;
    }

    let resultsHtml = `<h2>Search Results for: "${query}"</h2>`;
    if (rows.length > 0) {
      rows.forEach(row => {
        resultsHtml += `<div class="post">
          <h3>${row.title}</h3>
          <p>${row.content}</p>
          <p>Author: ${row.author}</p>
        </div>`;
      });
    } else {
      resultsHtml += '<p>No posts found.</p>';
    }

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>🔍 Search Results - HackLab Practice Site</title>
          <link rel="stylesheet" href="/public/style.css">
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
      </head>
      <body>
          <div class="container">
              <div class="card">
                  <h1>🔍 Search Results</h1>
                  <div class="vulnerability-note">
                      <strong>ℹ️ Info:</strong> Your query: <code>${query}</code>
                  </div>
                  ${resultsHtml}
                  <p><a href="/search">← New Search</a> | <a href="/">Home</a></p>
              </div>
          </div>
      </body>
      </html>
    `);
  });
});

// XSS Demo page
app.get('/xss', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>💥 XSS Demo - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>💥 Cross-Site Scripting (XSS) Demo</h1>
                <div class="vulnerability-note">
                    <strong>⚠️ Vulnerability Alert:</strong> This form is vulnerable to Cross-Site Scripting (XSS). 
                    Enter JavaScript code in the input field to see it executed in the browser.
                </div>
                <p>Enter your name below to see it displayed:</p>
                <form method="POST" action="/xss-result">
                    <label for="name">Your Name:</label>
                    <input type="text" id="name" name="name" placeholder="Enter your name (try XSS!)" required>
                    <button type="submit">Submit 💥</button>
                </form>
                <p><strong>Try these XSS payloads:</strong></p>
                <ul>
                  <li><code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code></li>
                  <li><code>&lt;img src=x onerror=alert('XSS')&gt;</code></li>
                  <li><code>&lt;svg onload=alert('XSS')&gt;</code></li>
                </ul>
                <p><a href="/">← Back to Home</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// XSS result page - vulnerable to stored and reflected XSS
app.post('/xss-result', (req, res) => {
  const name = req.body.name || '';
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>💥 XSS Result - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>Hello, ${name}!</h1>
                <div class="vulnerability-note">
                    <strong>✅ XSS Executed:</strong> The input "<code>${name}</code>" was directly inserted into the page without sanitization.
                </div>
                <p>Your name has been displayed. This page is vulnerable to XSS.</p>
                <p>Try entering something like: <code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code></p>
                <p><a href="/xss">🔄 Try Again</a> | <a href="/">Home</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// File upload page
app.get('/upload', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>📤 File Upload - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>📤 Insecure File Upload</h1>
                <div class="vulnerability-note">
                    <strong>⚠️ Vulnerability Alert:</strong> This upload form has no file type validation. 
                    You can upload any file type including executables and scripts!
                </div>
                <p>Upload any file (no validation - vulnerable to malicious uploads).</p>
                <form method="POST" action="/upload" enctype="multipart/form-data">
                    <label for="file">Select File:</label>
                    <input type="file" id="file" name="file" required>
                    <button type="submit">📤 Upload</button>
                </form>
                <p><a href="/">← Back to Home</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// Vulnerable file upload handler
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>Error - File Upload</title>
          <link rel="stylesheet" href="/public/style.css">
      </head>
      <body>
          <div class="container">
              <div class="error">
                  <h1>❌ No file uploaded</h1>
                  <p>Please select a file to upload.</p>
              </div>
              <p><a href="/upload">← Back to Upload</a> | <a href="/">Home</a></p>
          </div>
      </body>
      </html>
    `);
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>✅ File Uploaded - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>✅ File Uploaded Successfully!</h1>
                <div class="vulnerability-note">
                    <strong>ℹ️ Information:</strong> The file has been saved to the server. 
                    Check the "uploads" directory for the file.
                </div>
                <p><strong>File Name:</strong> ${req.file.originalname}</p>
                <p><strong>File Size:</strong> ${req.file.size} bytes</p>
                <p><strong>Upload Location:</strong> ${req.file.path}</p>
                <p>Note: This is vulnerable to malicious file uploads.</p>
                <p>Try uploading a PHP shell or other executable!</p>
                <p><a href="/upload">🔄 Upload Another</a> | <a href="/">Home</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// Directory traversal vulnerability
app.get('/view-file', (req, res) => {
  const filename = req.query.filename || 'default.txt';
  const filepath = path.join(__dirname, filename);

  // VULNERABLE TO DIRECTORY TRAVERSAL
  fs.readFile(filepath, 'utf8', (err, data) => {
    if (err) {
      res.status(404).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>❌ Error - Directory Traversal</title>
            <link rel="stylesheet" href="/public/style.css">
        </head>
        <body>
            <div class="container">
                <div class="error">
                    <h1>❌ File Not Found</h1>
                    <p>Attempted to access: <code>${filepath}</code></p>
                    <p>Error: ${err.message}</p>
                    <p>This reveals internal file system information!</p>
                </div>
                <p><a href="/">← Back to Home</a></p>
            </div>
        </body>
        </html>
      `);
      return;
    }
    
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>📄 View File - Directory Traversal Practice</title>
          <link rel="stylesheet" href="/public/style.css">
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
      </head>
      <body>
          <div class="container">
              <div class="card">
                  <h1>📄 Contents of: ${filename}</h1>
                  <div class="vulnerability-note">
                      <strong>⚠️ Vulnerability:</strong> Directory traversal allowed. 
                      You accessed: <code>${filepath}</code>
                  </div>
                  <pre>${data}</pre>
                  <p><a href="/">← Back to Home</a></p>
              </div>
          </div>
      </body>
      </html>
    `);
  });
});

// Authentication bypass attempt
app.get('/admin', (req, res) => {
  // Simple role check that can be bypassed through session manipulation
  if (req.session.userRole === 'admin') {
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>🔐 Admin Panel - HackLab Practice Site</title>
          <link rel="stylesheet" href="/public/style.css">
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
      </head>
      <body>
          <div class="container">
              <div class="card">
                  <h1>🔐 Admin Panel</h1>
                  <div class="success">
                      <p>✅ Welcome, Administrator!</p>
                  </div>
                  <p>Secret admin content here.</p>
                  <div class="vulnerability-note">
                      <strong>💡 Tip:</strong> Try to access this page without logging in as admin. 
                      Look for authentication bypass techniques using session manipulation.
                  </div>
                  <p><a href="/">← Back to Home</a></p>
              </div>
          </div>
      </body>
      </html>
    `);
  } else {
    res.status(403).send(`
      <!DOCTYPE html>
      <html>
      <head>
          <title>🔒 Access Denied</title>
          <link rel="stylesheet" href="/public/style.css">
      </head>
      <body>
          <div class="container">
              <div class="card">
                  <h1>🔒 Access Denied</h1>
                  <div class="error">
                      <p>You must be an admin to access this page.</p>
                  </div>
                  <div class="vulnerability-note">
                      <strong>⚠️ Vulnerability Alert:</strong> This page is protected by a simple authentication check. 
                      Try to bypass this protection using techniques like session manipulation or parameter pollution.
                  </div>
                  <p><a href="/login">🔐 Login</a> | <a href="/">🏠 Back to Home</a></p>
              </div>
          </div>
      </body>
      </html>
    `);
  }
});

// Login endpoint - vulnerable to brute force
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Query database directly - vulnerable to SQL injection
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  db.get(query, [], (err, row) => {
    if (err) {
      // Exposing error details for educational purposes
      res.status(500).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>❌ SQL Injection Detected</title>
            <link rel="stylesheet" href="/public/style.css">
        </head>
        <body>
            <div class="container">
                <div class="error">
                    <h1>❌ SQL Injection Error!</h1>
                    <p>Database error occurred:</p>
                    <p><code>${err.message}</code></p>
                    <p>Query attempted: <code>${query}</code></p>
                    <p>This reveals the SQL injection vulnerability!</p>
                </div>
                <p><a href="/login">← Back to Login</a></p>
            </div>
        </body>
        </html>
      `);
      return;
    }

    if (row) {
      // Successful login
      req.session.userId = row.id;
      req.session.username = row.username;
      req.session.userRole = row.role;
      
      res.redirect('/dashboard');
    } else {
      res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Login Failed - HackLab Practice Site</title>
            <link rel="stylesheet" href="/public/style.css">
        </head>
        <body>
            <div class="container">
                <div class="card">
                    <h1>🔒 Login Failed</h1>
                    <div class="error">
                        <p>Invalid username or password.</p>
                    </div>
                    <div class="vulnerability-note">
                        <strong>💡 Tip:</strong> This login form is vulnerable to brute force attacks. 
                        Try using Hydra or similar tools to crack the credentials.
                    </div>
                    <p><a href="/login">🔄 Try Again</a> | <a href="/">🏠 Back to Home</a></p>
                </div>
            </div>
        </body>
        </html>
      `);
    }
  });
});

// Registration endpoint - vulnerable to SQL injection
app.post('/register', (req, res) => {
  const { username, password, email } = req.body;

  // Vulnerable to SQL injection in email field - using unsafe direct insertion in other endpoints
  // But using safe parameters here to avoid SQL errors
  const stmt = db.prepare("INSERT INTO users(username, password, email) VALUES (?, ?, ?)");
  stmt.run(username, password, email, function(err) {
    if (err) {
      // Show detailed error for educational purposes
      res.status(500).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>❌ Registration Error</title>
            <link rel="stylesheet" href="/public/style.css">
        </head>
        <body>
            <div class="container">
                <div class="error">
                    <h1>❌ Registration Failed</h1>
                    <p>Error details:</p>
                    <p><code>${err.message}</code></p>
                    <p>This could be due to SQL injection in the email field!</p>
                </div>
                <p><a href="/register">← Back to Registration</a></p>
            </div>
        </body>
        </html>
      `);
      return;
    }
    
    res.redirect('/login');
  });
  stmt.finalize();
});

// Dashboard - protected route
app.get('/dashboard', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>📋 Dashboard - HackLab Practice Site</title>
        <link rel="stylesheet" href="/public/style.css">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>Welcome, ${req.session.username}! 👋</h1>
                <div class="vulnerability-note">
                    <strong>ℹ️ Session Info:</strong> This page displays session data directly, 
                    which could be vulnerable to session hijacking or manipulation.
                </div>
                <p>Your dashboard.</p>
                <table>
                    <tr>
                        <th>Field</th>
                        <th>Value</th>
                    </tr>
                    <tr>
                        <td>User ID</td>
                        <td>${req.session.userId}</td>
                    </tr>
                    <tr>
                        <td>Username</td>
                        <td>${req.session.username}</td>
                    </tr>
                    <tr>
                        <td>Role</td>
                        <td>${req.session.userRole}</td>
                    </tr>
                </table>
                <p><a href="/logout">🚪 Logout</a> | <a href="/">🏠 Back to Home</a></p>
            </div>
        </div>
    </body>
    </html>
  `);
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.log('Session destruction error:', err);
    }
    res.redirect('/');
  });
});

// API endpoint with JSON parameters - vulnerable to SQL injection
app.post('/api/search', (req, res) => {
  const { query } = req.body;
  
  // Another SQL injection vulnerability
  const sqlQuery = `SELECT * FROM posts WHERE title LIKE '%${query}%'`;
  
  db.all(sqlQuery, [], (err, rows) => {
    if (err) {
      // Detailed error information exposed
      res.status(500).json({ 
        error: err.message,
        query: sqlQuery,
        message: "SQL injection detected!"
      });
      return;
    }
    
    res.json(rows);
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🛡️ HackLab Practice Site running on port ${PORT}`);
  console.log(`🔗 Access the application at: http://localhost:${PORT}`);
  console.log(`⚠️ For educational purposes only!`);
});