// =========================================================
// Poções e Soluções — frontend (site do comprador)
// Recupera as poções do Web Service via AJAX (Fetch API)
// e renderiza os cards na seção "Poções Disponíveis".
// =========================================================

const API_URL = 'http://localhost:3000/api';

// Formata o preço como "X moedas" (as poções são vendidas em moedas).
function formatarPreco(preco) {
  const valor = Number(preco);
  const inteiro = Number.isInteger(valor) ? valor : valor.toFixed(2);
  return `${inteiro} <small>moedas</small>`;
}

// Escapa texto para evitar quebrar o HTML ao injetar dados dinâmicos.
function escapeHtml(texto) {
  if (texto === null || texto === undefined) return '';
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Busca as poções no Web Service (AJAX).
function fetchPocoes() {
  return fetch(`${API_URL}/pocoes`).then((res) => {
    if (!res.ok) throw new Error('Falha ao buscar poções');
    return res.json();
  });
}

// Monta o HTML de um card de poção.
function renderCard(pocao) {
  const imagem = pocao.imagem || 'https://placehold.co/400x400/1a1a2e/8c8a99?text=Po%C3%A7%C3%A3o';
  return `
    <article class="product-card">
      <img class="product-card-img" src="${escapeHtml(imagem)}" alt="${escapeHtml(pocao.nome)}"
           onerror="this.src='https://placehold.co/400x400/1a1a2e/8c8a99?text=Sem+Imagem'">
      <div class="product-card-body">
        <h3 class="product-card-title">${escapeHtml(pocao.nome)}</h3>
        <p class="product-card-desc">${escapeHtml(pocao.descricao)}</p>
        <div class="product-card-footer">
          <span class="product-price">${formatarPreco(pocao.preco)}</span>
          <button class="btn-buy" onclick="comprar('${escapeHtml(pocao.nome)}')">Comprar</button>
        </div>
      </div>
    </article>
  `;
}

// Renderiza a lista de poções na grade.
function renderPocoes() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  fetchPocoes()
    .then((pocoes) => {
      if (!pocoes.length) {
        grid.innerHTML = '<p class="grid-status">Nenhuma poção cadastrada no momento.</p>';
        return;
      }
      grid.innerHTML = pocoes.map(renderCard).join('');
    })
    .catch((err) => {
      console.error('Erro ao carregar poções:', err);
      grid.innerHTML =
        '<p class="grid-status">Não foi possível carregar as poções. Verifique se o servidor está rodando.</p>';
    });
}

// O botão "Comprar" é apenas demonstrativo nesta entrega.
function comprar(nome) {
  alert(`A funcionalidade de compra ainda não está disponível.\nVocê selecionou: ${nome}`);
}

document.addEventListener('DOMContentLoaded', renderPocoes);
