const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// Returns the correct Content-Type based on file extension
function getContentType(filePath) {
    const ext = path.extname(filePath).slice(1).toLowerCase();
    const types = {
        html: 'text/html',
        css:  'text/css',
        js:   'text/javascript',
        png:  'image/png',
        jpg:  'image/jpeg',
        jpeg: 'image/jpeg',
        svg:  'image/svg+xml',
        ico:  'image/x-icon',
        webp: 'image/webp',
    };
    return types[ext] || 'application/octet-stream';
}

// Reads a file and sends it as the HTTP response
function serveFile(res, filePath, statusCode) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // If the file itself can't be read, send a plain text error
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('500 - Internal Server Error');
        } else {
            res.writeHead(statusCode, { 'Content-Type': getContentType(filePath) });
            res.end(data);
        }
    });
}

const server = http.createServer((req, res) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);

    // Route: pages
    if (req.url === '/') {
        serveFile(res, 'index.html', 200);
    } else if (req.url === '/about') {
        serveFile(res, 'about.html', 200);
    } else if (req.url === '/contact-me') {
        serveFile(res, 'contact-me.html', 200);

    // Route: static assets (css, images, etc.)
    } else if (req.url === '/style.css') {
        serveFile(res, 'style.css', 200);
    } else if (req.url.startsWith('/img/')) {
        serveFile(res, req.url.slice(1), 200);

    // Route: 404 fallback
    } else {
        serveFile(res, '404.html', 404);
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});