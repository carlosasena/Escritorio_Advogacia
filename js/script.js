// PREENCHER: canais que recebem as mensagens do formulário
const CONTATO = {
  whatsapp: '', // somente números, com país e DDD. Ex.: 55DDNNNNNNNNN
  email: ''     // e-mail institucional do escritório
};

document.documentElement.classList.add('js');

// Menu no celular
const botao = document.querySelector('.menu-botao');
const menu = document.getElementById('menu');
function alternarMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botao.setAttribute('aria-expanded', String(abrir));
  botao.textContent = abrir ? 'Fechar' : 'Menu';
}
botao.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) {
    alternarMenu(false);
    botao.focus();
  }
});

// Ano do rodapé
document.querySelector('[data-ano]').textContent = new Date().getFullYear();

// Formulário de contato
const form = document.getElementById('formulario');
if (form) {
  const area = new URLSearchParams(location.search).get('area');
  if ([...form.area.options].some((o) => o.value === area)) form.area.value = area;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const canal = e.submitter ? e.submitter.value : 'email';
    const aviso = form.querySelector('.formulario__aviso');

    if (!CONTATO[canal]) {
      aviso.textContent = 'Este canal de envio ainda não está disponível. Sua mensagem não foi enviada.';
      return;
    }

    const texto = [
      'Nome: ' + form.nome.value,
      'E-mail: ' + form.email.value,
      'Telefone: ' + form.telefone.value,
      'Área: ' + form.area.selectedOptions[0].text,
      '',
      form.relato.value
    ].join('\n');

    if (canal === 'whatsapp') {
      window.open('https://wa.me/' + CONTATO.whatsapp + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
      aviso.textContent = 'Para concluir, envie a mensagem na janela do WhatsApp.';
    } else {
      location.href = 'mailto:' + CONTATO.email + '?subject=' + encodeURIComponent('Contato pelo site') + '&body=' + encodeURIComponent(texto);
      aviso.textContent = 'Para concluir, envie a mensagem no seu aplicativo de e-mail.';
    }
  });
}
