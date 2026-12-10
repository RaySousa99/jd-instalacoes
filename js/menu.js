/* =========================================================
   MENU — abre/fecha o menu no tablet e celular
   ========================================================= */
(function () {
  var botao = document.querySelector('.hamburguer');
  var menu = document.getElementById('menu-mobile');
  if (!botao || !menu) return;

  function abrir() {
    menu.hidden = false;
    botao.classList.add('aberto');
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu');
  }

  function fechar() {
    menu.hidden = true;
    botao.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
  }

  botao.addEventListener('click', function () {
    menu.hidden ? abrir() : fechar();
  });

  // Fecha ao tocar em um link do menu
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fechar);
  });

  // Fecha com a tecla Esc
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) { fechar(); botao.focus(); }
  });

  // Fecha se a tela crescer para tamanho de computador
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) {
    if (e.matches) fechar();
  });
})();
