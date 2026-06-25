const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDb } = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Importação das Rotas
const authRoutes = require('./routes/auth');
const pocoesRoutes = require('./routes/pocoes');

// Endpoint de teste de saúde (Ping)
app.get('/api/ping', (req, res) => {
    res.json({ message: "Servidor online e rodando!" });
});

// Registro de Rotas na API
app.use('/api/auth', authRoutes);
app.use('/api/pocoes', pocoesRoutes);

// Servir o Frontend (HTML, CSS, JS) que está na raiz do projeto
app.use(express.static(path.join(__dirname, '../')));

const PORT = process.env.PORT || 3000;

// O banco é em memória, então precisamos criá-lo e populá-lo antes de aceitar requisições.
(async () => {
    try {
        await initDb();
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT} — http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Falha ao inicializar o banco de dados:', err);
        process.exit(1);
    }
})();
