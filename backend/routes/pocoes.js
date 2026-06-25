const express = require('express');
const { Pocao } = require('../db');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

// Listar todas as poções (Acesso Público)
router.get('/', async (req, res) => {
    try {
        const pocoes = await Pocao.findAll({ order: [['id', 'ASC']] });
        res.json(pocoes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar poções." });
    }
});

// Cadastrar nova poção (Apenas Admin)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { nome, descricao, imagem, preco } = req.body;

        if (!nome || preco === undefined || preco === null || preco === '') {
            return res.status(400).json({ error: "Nome e preço são obrigatórios." });
        }

        const novaPocao = await Pocao.create({ nome, descricao, imagem, preco });
        res.status(201).json(novaPocao);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao criar poção." });
    }
});

// Remover poção (Apenas Admin)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const removidas = await Pocao.destroy({ where: { id } });

        if (removidas === 0) {
            return res.status(404).json({ error: "Poção não encontrada." });
        }

        res.json({ message: "Poção removida com sucesso." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao remover poção." });
    }
});

module.exports = router;
