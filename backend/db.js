const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Conexão com banco SQLite em memória (dica obrigatória da atividade).
// Como o banco vive apenas na memória, ele é recriado e re-populado a cada
// inicialização do servidor (ver initDb()).
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: ':memory:',
  logging: false,
});

// --- Modelos ---

// Poção: campos exigidos pela atividade (nome, descrição, imagem e preço).
const Pocao = sequelize.define('Pocao', {
  nome: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT },
  imagem: { type: DataTypes.STRING }, // URL ou caminho da imagem
  preco: { type: DataTypes.DECIMAL(10, 2), allowNull: false }, // em "moedas"
}, {
  tableName: 'pocoes',
});

// Usuário: usado apenas para autenticar a administradora da loja.
const Usuario = sequelize.define('Usuario', {
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  senha_hash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: 'cliente' }, // 'cliente' ou 'admin'
}, {
  tableName: 'usuarios',
});

// Poções iniciais (exemplos fornecidos no enunciado da atividade).
// As imagens são URLs de placeholder — a atividade permite salvar apenas a URL.
const POCOES_INICIAIS = [
  {
    nome: 'Poção Blue Sky',
    descricao: 'Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.',
    imagem: 'https://i.ibb.co/ZzS7xb2/rsz-sky.png',
    preco: 300,
  },
  {
    nome: 'Poção do Perfume Misterioso',
    descricao: 'Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.',
    imagem: 'https://i.ibb.co/pyhZJXf/rsz-lilas.png',
    preco: 200,
  },
  {
    nome: 'Poção de Pinus',
    descricao: 'Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.',
    imagem: 'https://i.ibb.co/DkzdL1q/rsz-pinus.png',
    preco: 3000,
  },
  {
    nome: 'Poção da Beleza Eterna',
    descricao: 'Veneno que mata rápido.',
    imagem: 'https://i.ibb.co/9p872NK/rsz-1beleza.png',
    preco: 100,
  },
  {
    nome: 'Poção do Arco Íris',
    descricao: 'Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias.',
    imagem: 'https://i.ibb.co/PrC09MP/rsz-2unicornio.png',
    preco: 120,
  },
  {
    nome: 'Caldeirão das Verdades Secretas',
    descricao: 'As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.',
    imagem: 'https://i.ibb.co/s9Lyvj8/rsz-verdades.png',
    preco: 150,
  },
];

// Cria as tabelas e popula o banco com os dados iniciais e o admin hard-coded.
async function initDb() {
  await sequelize.sync({ force: true });

  // Popula as poções de exemplo
  await Pocao.bulkCreate(POCOES_INICIAIS);

  // Cria o usuário administrador (credenciais vindas do .env, com defaults)
  const adminNome = process.env.ADMIN_NOME || 'Annabelle Merigold';
  const adminEmail = process.env.ADMIN_EMAIL || 'annabelle@pocoes.com';
  const adminSenha = process.env.ADMIN_SENHA || 'merigold1867';
  const senhaHash = await bcrypt.hash(adminSenha, 10);

  await Usuario.create({
    nome: adminNome,
    email: adminEmail,
    senha_hash: senhaHash,
    role: 'admin',
  });

  console.log(`Banco em memória inicializado: ${POCOES_INICIAIS.length} poções e 1 admin (${adminEmail}).`);
}

module.exports = { sequelize, Pocao, Usuario, initDb };
