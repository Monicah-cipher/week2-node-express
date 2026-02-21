require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 1. JSON Parsing Middleware
app.use(express.json());

// 2. Serve Static HTML from 'public' folder
app.use(express.static('public'));

// 3. Bonus: Custom Middleware to log requests
app.use((req, res, next) => {
    console.log(`${req.method} request to ${req.url}`);
    next();
});

// Route: GET / (Serves your index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route: POST /user (Accepts name, email)
app.post('/user', (req, res) => {
    const { name, email } = req.body;
    // Error handling: 400 for missing data
    if (!name || !email) {
        return res.status(400).send("Error: Missing name or email");
    }
    res.send(`Hello, ${name}!`);
});

// Route: GET /user/:id (User profile)
app.get('/user/:id', (req, res) => {
    res.send(`User ${req.params.id} profile`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});