/* =========================================================
   ANIMAÇÕES — revela as seções conforme a pessoa rola
   (funciona em todos os navegadores)
   ========================================================= */
(function () {
  var itens = document.querySelectorAll('.revelar');

  if (!('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      var el = entrada.target;

      // Itens lado a lado aparecem um depois do outro
      var irmaos = Array.prototype.filter.call(el.parentElement.children, function (c) {
        return c.classList.contains('revelar');
      });
      var posicao = irmaos.indexOf(el);
      el.style.transitionDelay = (posicao > 0 ? Math.min(posicao, 5) * 90 : 0) + 'ms';

      el.classList.add('visivel');
      observador.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  itens.forEach(function (el) { observador.observe(el); });

  // Ano atual no rodapé
  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();
})();
