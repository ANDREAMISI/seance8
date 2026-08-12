const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>CI/CD Demo</title></head>
        <body>
            <h1>🚀 DevOps CI/CD avec GitHub Actions</h1>
            <p>Déploiement automatisé !</p>
            <p>Version: 1.0.0</p>
        </body>
        </html>
    `);
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

app.listen(port, () => {
    console.log(`App démarrée sur le port ${port}`);
});
