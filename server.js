const express = require('express');
const path = require('path');
const app = express();

// Basic request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Serve static files from public directory
app.use(express.static('public'));

// Default route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
    res.send('OK');
});

// Start server
const port = 3000;
app.listen(port, () => {
    console.clear();
    console.log('='.repeat(50));
    console.log(`Server is running at http://localhost:${port}`);
    console.log('='.repeat(50));
});