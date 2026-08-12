const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>Docker TP</title></head>
        <body>
            <h1>Bienvenue sur mon application Node.js !</h1>
            <p>Conteneurisée avec Docker Multi-stage</p>
            <p>TP DevOps - Séance 5</p>
        </body>
        </html>
    `);
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

app.listen(port, () => {
    console.log(`Application démarrée sur le port ${port}`);
});
