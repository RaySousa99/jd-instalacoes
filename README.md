# JD Instalações — site

Site de apresentação da **JD Instalações Profissionais** (rodapés, piso vinílico, revestimentos, boiseries e acabamentos de alto padrão em São Paulo e região).
Instagram: [@jdinstalacoes.profissionais](https://instagram.com/jdinstalacoes.profissionais)

Desenvolvido por [Ray Sousa](https://raysousa.com.br/).

**Ver o site:** https://raysousa99.github.io/jd-instalacoes/

![Site da JD Instalações no computador e no celular](assets/preview/capa.webp)

| Serviços e orçamento | Menu no celular |
|---|---|
| ![Seção de serviços e formulário de orçamento](assets/preview/secoes.webp) | ![Menu em tela cheia no celular](assets/preview/mobile.webp) |

## Destaques

- Visual grafite e dourado com animações de entrada, letreiro de serviços e seções que aparecem ao rolar
- Menu próprio para computador, tablet e celular, com botão flutuante do WhatsApp
- Formulário de orçamento com escolha de serviços que abre o WhatsApp com a mensagem pronta
- Acessível (teclado, foco visível, textos alternativos) e respeita "reduzir movimento"

## Como abrir

É um site estático (HTML, CSS e JavaScript puros, sem instalar nada).
Dê dois cliques em `index.html` ou abra a pasta no VS Code com a extensão **Live Server**.

## Estrutura

```
jd-instalacoes/
├── index.html            ← página (cada parte marcada com um comentário ===== NOME =====)
├── css/
│   ├── base.css          ← cores, fontes, botões e utilitários (mude as cores em :root)
│   ├── animacoes.css     ← entradas, revelar ao rolar, brilho, pulso, flutuar
│   ├── header.css        ← cabeçalho e menu (computador / tablet / celular)
│   ├── hero.css          ← primeira dobra
│   ├── faixa.css         ← letreiro de serviços
│   ├── servicos.css      ← cartões de serviços
│   ├── portfolio.css     ← obras recentes
│   ├── processo.css      ← como trabalhamos
│   ├── diferenciais.css  ← por que a JD + área de atendimento
│   ├── contato.css       ← canais + formulário
│   ├── footer.css        ← rodapé
│   └── whatsapp.css      ← botão flutuante
├── js/
│   ├── config.js         ← WhatsApp, e-mail e mensagem padrão (PREENCHER)
│   ├── menu.js           ← abre/fecha menu no tablet e celular
│   ├── animacoes.js      ← revela seções ao rolar + ano do rodapé
│   └── contato.js        ← chips de serviço e envio do formulário para o WhatsApp
└── assets/
    ├── img/              ← fotos das obras
    └── preview/          ← imagens de apresentação deste README
```

## Menu por tamanho de tela

| Tela | O que aparece |
|---|---|
| Computador (≥ 1024px) | Todos os links + botão "Pedir orçamento" |
| Tablet (640–1023px) | Logo + "Pedir orçamento" + botão de menu |
| Celular (< 640px) | Logo + botão de menu |

## O que falta preencher

- `js/config.js`: número do WhatsApp e e-mail (o formulário e o botão flutuante passam a abrir o WhatsApp com a mensagem pronta)
- No `index.html`: `[ANOS]`, `[PRAZO]`, `[CIDADES ATENDIDAS]`, `[BAIRRO]`, `[HORÁRIO DE ATENDIMENTO]`, `[CNPJ]`

## Como colocar as fotos

1. Salve as fotos em `assets/img/` (ex.: `hero.jpg`, `obra-1.jpg`, `obra-2.jpg`, `obra-3.jpg`), de preferência em formato vertical 4:5 e até ~300 KB cada.
2. No `index.html`, troque cada `<div class="foto-placeholder">…</div>` por:
   ```html
   <img src="assets/img/obra-1.jpg" alt="Descrição da obra" loading="lazy">
   ```
   No topo (hero), use `hero.jpg` sem `loading="lazy"`.

## Próximos passos

- Fotos reais das obras
- Depoimentos reais de clientes (Google / Instagram)
- Domínio e publicação (Netlify, Vercel ou hospedagem própria)
