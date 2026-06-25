# Poções e Soluções 🍂

Loja de poções de **Annabelle Merigold**, localizada no Beco da Última Saída.
Projeto da **Atividade Prática 2** da disciplina SCC0219 — Introdução ao Desenvolvimento Web.

O sistema é composto por:

- um **Web Service** (API REST) que permite **cadastrar, listar e remover** poções;
- um **site do comprador** que lista as poções disponíveis (via JavaScript + AJAX);
- uma **página de administração** protegida por login para gerenciar o catálogo.

## 🧰 Tecnologias

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla) + AJAX (Fetch API), TailwindCSS (via CDN).
- **Backend:** Node.js + Express.
- **Banco de dados:** **SQLite em memória** via **Sequelize** (conforme dica obrigatória da atividade).
- **Autenticação:** JWT + bcrypt.

> ⚠️ **Banco em memória:** o banco vive apenas enquanto o servidor está rodando. A cada
> inicialização ele é recriado e re-populado com as poções iniciais e o usuário administrador.
> Alterações feitas pelo painel (cadastrar/remover) **não persistem** após reiniciar o servidor.

## 📁 Estrutura

```
pocao/
├── index.html        # Site do comprador (loja, história desde 1867, contato, poções)
├── login.html        # Login da administradora
├── backoffice.html   # Painel admin: cadastrar / listar / remover poções
├── main.js           # Recupera as poções do Web Service via AJAX e renderiza os cards
├── style.css         # Tema escuro + fonte clássica (Gill Sans)
└── backend/
    ├── server.js     # Ponto de entrada: inicializa o banco e sobe a API + frontend
    ├── db.js         # Sequelize (SQLite :memory:), modelos e seed inicial
    ├── routes/
    │   ├── auth.js   # POST /api/auth/login
    │   └── pocoes.js # GET (público), POST e DELETE (admin)
    ├── middlewares/
    │   └── auth.js   # authenticateToken + requireAdmin (JWT)
    └── .env.example  # Variáveis de ambiente de exemplo
```

## 🚀 Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 16+ recomendada). **Não é necessário Docker** — o
  SQLite em memória é embutido.

### Passos

```bash
# 1. Entre na pasta do backend
cd backend

# 2. (Opcional) crie o seu arquivo de variáveis de ambiente
cp .env.example .env

# 3. Instale as dependências (apenas na primeira vez)
npm install

# 4. Inicie o servidor
npm start
```

O servidor sobe em **http://localhost:3000** e serve tanto a API quanto o frontend.
Abra <http://localhost:3000> no navegador para ver a loja.

## 🔑 Credenciais do administrador

O usuário admin é criado automaticamente na inicialização (valores definidos no `.env`,
ou os padrões abaixo):

| Campo  | Valor                  |
|--------|------------------------|
| E-mail | `annabelle@pocoes.com` |
| Senha  | `merigold1867`         |

Acesse <http://localhost:3000/login.html> (ou clique em **Admin** no menu) e faça login para
abrir o painel de gerenciamento.

## 🔌 Endpoints da API

| Método | Rota               | Acesso  | Descrição                  |
|--------|--------------------|---------|----------------------------|
| GET    | `/api/ping`        | Público | Teste de saúde do servidor |
| POST   | `/api/auth/login`  | Público | Login (retorna token JWT)  |
| GET    | `/api/pocoes`      | Público | Lista todas as poções      |
| POST   | `/api/pocoes`      | Admin   | Cadastra uma nova poção    |
| DELETE | `/api/pocoes/:id`  | Admin   | Remove uma poção           |

As rotas de admin exigem o cabeçalho `Authorization: Bearer <token>`.

Campos de uma poção: `nome`, `descricao`, `imagem` (URL/caminho) e `preco` (em moedas).
