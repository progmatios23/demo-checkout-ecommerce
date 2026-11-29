const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const FRETE_GRATIS = 120;
const FRETE = 19.9;
let carrinho = JSON.parse(localStorage.getItem('carrinho-vila') || '{}');

const grid = document.getElementById('produtos');
const gaveta = document.getElementById('carrinho');
const overlay = document.getElementById('overlay');

function salvar() { localStorage.setItem('carrinho-vila', JSON.stringify(carrinho)); }
function itens() { return Object.entries(carrinho).map(([id, qtd]) => ({ ...PRODUTOS.find((p) => p.id === id), qtd })); }
function subtotal() { return itens().reduce((s, i) => s + i.preco * i.qtd, 0); }

function renderProdutos() {
  grid.innerHTML = PRODUTOS.map((p) => `
    <article class="produto">
      <div class="produto__img" style="background:${p.cor}"><span>${p.origem}</span></div>
      <div class="produto__info">
        <h2>${p.nome}</h2>
        <p>${p.nota} · ${p.peso}</p>
        <div class="produto__rodape"><strong>${brl(p.preco)}</strong><button class="botao botao--pequeno" data-add="${p.id}">Adicionar</button></div>
      </div>
    </article>`).join('');
}

function renderCarrinho() {
  const lista = itens();
  const contador = lista.reduce((s, i) => s + i.qtd, 0);
  document.getElementById('contador').textContent = contador;
  const alvo = document.getElementById('itens');
  if (!lista.length) {
    alvo.innerHTML = '<p class="vazio">Seu carrinho está vazio. Escolha um café acima.</p>';
  } else {
    alvo.innerHTML = lista.map((i) => `
      <div class="item">
        <div class="item__cor" style="background:${i.cor}"></div>
        <div class="item__info"><strong>${i.nome}</strong><span>${i.peso} · ${brl(i.preco)}</span>
          <div class="qtd"><button data-menos="${i.id}" aria-label="Diminuir">−</button><span>${i.qtd}</span><button data-mais="${i.id}" aria-label="Aumentar">+</button></div>
        </div>
        <strong class="item__total">${brl(i.preco * i.qtd)}</strong>
      </div>`).join('');
  }
  const sub = subtotal();
  const frete = sub === 0 || sub >= FRETE_GRATIS ? 0 : FRETE;
  document.getElementById('subtotal').textContent = brl(sub);
  document.getElementById('frete').textContent = frete === 0 ? 'grátis' : brl(frete);
  document.getElementById('total').textContent = brl(sub + frete);
  document.getElementById('irCheckout').disabled = sub === 0;
  salvar();
}

function abrirCarrinho() { gaveta.hidden = false; overlay.hidden = false; document.body.classList.add('travado'); renderCarrinho(); }
function fecharCarrinho() { gaveta.hidden = true; overlay.hidden = true; document.body.classList.remove('travado'); }

document.addEventListener('click', (evento) => {
  const alvo = evento.target.closest('[data-add],[data-mais],[data-menos]');
  if (!alvo) return;
  if (alvo.dataset.add) { const id = alvo.dataset.add; carrinho[id] = (carrinho[id] || 0) + 1; abrirCarrinho(); }
  if (alvo.dataset.mais) { carrinho[alvo.dataset.mais] += 1; }
  if (alvo.dataset.menos) { const id = alvo.dataset.menos; carrinho[id] -= 1; if (carrinho[id] <= 0) delete carrinho[id]; }
  renderCarrinho();
});

document.getElementById('abrirCarrinho').addEventListener('click', abrirCarrinho);
document.getElementById('fecharCarrinho').addEventListener('click', fecharCarrinho);
overlay.addEventListener('click', fecharCarrinho);

const modal = document.getElementById('checkout');
const form = document.getElementById('formCheckout');
const erro = document.getElementById('erroCheckout');
document.getElementById('irCheckout').addEventListener('click', () => { fecharCarrinho(); modal.hidden = false; });
document.getElementById('fecharCheckout').addEventListener('click', () => { modal.hidden = true; });

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(form);
  const nome = String(dados.get('nome') || '').trim();
  const email = String(dados.get('email') || '').trim();
  const cep = String(dados.get('cep') || '').replace(/\D/g, '');
  const endereco = String(dados.get('endereco') || '').trim();
  if (nome.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || cep.length !== 8 || endereco.length < 5) {
    erro.textContent = 'Confira nome, e-mail válido, CEP com 8 dígitos e endereço completo.';
    return;
  }
  erro.textContent = '';
  const sub = subtotal();
  const frete = sub >= FRETE_GRATIS ? 0 : FRETE;
  document.getElementById('resumoPedido').textContent =
    `${nome}, seu pedido de ${brl(sub + frete)} foi registrado (${itens().reduce((s, i) => s + i.qtd, 0)} item(ns)). `
    + 'Esta é uma demonstração: nenhuma cobrança foi feita.';
  form.hidden = true;
  document.getElementById('sucesso').hidden = false;
  carrinho = {}; renderCarrinho(); localStorage.removeItem('carrinho-vila');
});
document.getElementById('novoPedido').addEventListener('click', () => { modal.hidden = true; form.hidden = false; document.getElementById('sucesso').hidden = true; form.reset(); });

renderProdutos(); renderCarrinho();
