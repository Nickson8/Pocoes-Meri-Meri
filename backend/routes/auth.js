const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../db');

const router = express.Router();

// Login (a loja possui apenas a administradora; não há cadastro de usuários)
router.post('/login', async (req, res) => {
    try {
        const { email, senha } = req.body;

        const user = await Usuario.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ error: "Credenciais inválidas." });
        }

        const validPassword = await bcrypt.compare(senha, user.senha_hash);
        if (!validPassword) {
            return res.status(400).json({ error: "Credenciais inválidas." });
        }

        // Gerar Token JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'super_secret_jwt_key_pocoes_1867',
            { expiresIn: '24h' }
        );

        res.json({
            message: "Login bem sucedido!",
            token,
            user: { id: user.id, nome: user.nome, email: user.email, role: user.role }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao realizar login." });
    }
});

module.exports = router;
