/* =========================================================
   CONTATO — escolha de serviços, links de WhatsApp/e-mail
   e envio do formulário direto para o WhatsApp da JD
   ========================================================= */
(function () {
  var cfg = window.JD_CONFIG || {};

  function linkWhatsApp(texto) {
    var numero = (cfg.whatsapp || '').replace(/\D/g, '');
    if (!numero) return null;
    return 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto || cfg.mensagemPadrao || '');
  }

  // Preenche textos vindos da configuração
  document.querySelectorAll('[data-campo]').forEach(function (el) {
    var valor = cfg[el.getAttribute('data-campo')];
    if (valor) el.textContent = valor;
  });

  // Botões/links de WhatsApp
  document.querySelectorAll('[data-whatsapp]').forEach(function (el) {
    var url = linkWhatsApp();
    if (url) {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.href = '#contato';
    }
  });

  // Link de e-mail
  var email = document.querySelector('[data-email]');
  if (email) email.href = cfg.email ? 'mailto:' + cfg.email : '#contato';

  // Chips de serviços (liga/desliga)
  document.querySelectorAll('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var ligado = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', ligado ? 'false' : 'true');
    });
  });

  // Formulário → mensagem pronta no WhatsApp
  var form = document.getElementById('form-orcamento');
  if (!form) return;
  var erro = form.querySelector('.formulario__erro');

  function mostrarErro(msg, campo) {
    erro.textContent = msg;
    erro.hidden = false;
    if (campo) { campo.setAttribute('aria-invalid', 'true'); campo.focus(); }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    erro.hidden = true;
    form.querySelectorAll('[aria-invalid]').forEach(function (c) { c.removeAttribute('aria-invalid'); });

    var nome = form.nome.value.trim();
    var telefone = form.telefone.value.trim();
    var servicos = Array.prototype.map.call(
      form.querySelectorAll('.chip[aria-pressed="true"]'),
      function (c) { return c.textContent.trim(); }
    );

    if (!nome) return mostrarErro('Escreva seu nome para continuar.', form.nome);
    if (telefone.replace(/\D/g, '').length < 10) return mostrarErro('Informe um WhatsApp com DDD, por exemplo (11) 90000-0000.', form.telefone);
    if (!servicos.length) return mostrarErro('Escolha pelo menos um serviço.');

    var linhas = [
      'Olá! Quero um orçamento pelo site.',
      '',
      '*Nome:* ' + nome,
      '*WhatsApp:* ' + telefone,
      form.local.value.trim() ? '*Local:* ' + form.local.value.trim() : '',
      form.metragem.value.trim() ? '*Metragem:* ' + form.metragem.value.trim() : '',
      '*Serviços:* ' + servicos.join(', '),
      form.mensagem.value.trim() ? '*Projeto:* ' + form.mensagem.value.trim() : ''
    ].filter(function (l, i) { return l !== '' || i === 1; });

    var url = linkWhatsApp(linhas.join('\n'));
    if (!url) return mostrarErro('O WhatsApp da empresa ainda não foi configurado (js/config.js).');

    window.open(url, '_blank', 'noopener');
  });
})();
