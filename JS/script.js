const express = require('express');
const sqlite3 = require('sqlite3');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Conectar ao banco de dados
const db = new sqlite3.Database('cantina.db');

// Rotas
app.get('/products', (req, res) => {
    db.all('SELECT * FROM products', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

app.get('/orders', (req, res) => {
    db.all('SELECT * FROM orders', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

app.post('/login', (req, res) => {
    const { email, senha } = req.body;
    db.get('SELECT * FROM login WHERE email = ? AND senha = ?', [email, senha], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            res.json({ success: true });
        } else {
            res.status(401).json({ success: false });
        }
    });
});

// Iniciar o servidor
app.listen(port, () => {
    console.log(`Servidor iniciado na porta ${port}`);
});