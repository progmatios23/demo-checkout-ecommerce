# Loja demo — Vila Café

[![ci](https://github.com/progmatios23/demo-checkout-ecommerce/actions/workflows/ci.yml/badge.svg)](https://github.com/progmatios23/demo-checkout-ecommerce/actions/workflows/ci.yml)

Catálogo com carrinho persistente e checkout simulado. Serve como peça de
portfólio de e-commerce front-end: estado, validação, acessibilidade e nenhuma
dependência.

**Demo:** https://progmatios23.github.io/demo-checkout-ecommerce/

## O que está pronto
- 6 produtos com imagem gerada em CSS (zero peso de asset)
- carrinho em gaveta, quantidade, remoção e persistência em `localStorage`
- frete grátis acima de R$ 120 e total recalculado em tempo real
- checkout com validação de nome, e-mail, CEP e endereço + confirmação
- foco preso no diálogo, `Esc` e overlay fecham, foco volta ao botão de origem

## Stack
HTML5, CSS3 e JavaScript puro.

## Rodar
```bash
python3 -m http.server 8080
```

## Decisões
- **Estado explícito.** O carrinho é um objeto `{id: quantidade}`; preço vem sempre do catálogo, nunca do DOM.
- **Checkout honesto.** Deixa claro que é demonstração e não cobra nada.
- **Sem imagem externa.** Cada café tem gradiente próprio; a página carrega instantânea.

MIT.
