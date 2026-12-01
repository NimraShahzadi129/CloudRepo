const express = require('express');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Home route
app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to My Node.js Application!</h1>
        <p>Application is running successfully.</p>
    `);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
