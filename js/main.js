// ==========================================================
// Livrise — interações do site
// ==========================================================

// PREENCHER: número de WhatsApp da Livrise, só dígitos, com 55 + DDD.
// Exemplo: '5511912345678'. Enquanto estiver vazio, os botões levam ao formulário.
const WHATSAPP = '';

const MSG_PADRAO = 'Olá! Vim pelo site da Livrise e gostaria de uma análise gratuita do meu contrato.';

function linkWhatsApp(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

// links de WhatsApp (botão flutuante e contato)
document.querySelectorAll('[data-whatsapp]').forEach((a) => {
  if (WHATSAPP) {
    a.href = linkWhatsApp(MSG_PADRAO);
    a.target = '_blank';
    a.rel = 'noopener';
  } else {
    a.href = '#contato';
  }
});

// menu do celular
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
function fecharMenu() {
  menu.classList.remove('aberto');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Abrir menu');
}
menuBtn.addEventListener('click', () => {
  const abrir = !menu.classList.contains('aberto');
  menu.classList.toggle('aberto', abrir);
  menuBtn.setAttribute('aria-expanded', String(abrir));
  menuBtn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// linha sob o topo depois de rolar
const topo = document.getElementById('topo');
const marcarTopo = () => topo.classList.toggle('rolou', window.scrollY > 8);
window.addEventListener('scroll', marcarTopo, { passive: true });
marcarTopo();

// entrada suave dos blocos
const blocos = document.querySelectorAll('.sec__head, .passos li, .card, .valores li, .faq, .form, .contato__txt, .sobre__txt, .sobre-claro__txt');
if ('IntersectionObserver' in window) {
  blocos.forEach((el) => el.classList.add('revela'));
  const obs = new IntersectionObserver((itens) => {
    itens.forEach((it) => {
      if (it.isIntersecting) { it.target.classList.add('visivel'); obs.unobserve(it.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  blocos.forEach((el) => obs.observe(el));
}

// máscara simples de telefone
const tel = document.getElementById('f-tel');
tel.addEventListener('input', () => {
  const d = tel.value.replace(/\D/g, '').slice(0, 11);
  let v = d;
  if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 7) v = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  tel.value = v;
});

// formulário: monta a mensagem e abre o WhatsApp
const form = document.getElementById('form-contato');
const erro = document.getElementById('form-erro');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  const fone = form.telefone.value.replace(/\D/g, '');
  const aceite = document.getElementById('f-aceite').checked;

  form.nome.classList.toggle('invalido', !nome);
  form.telefone.classList.toggle('invalido', fone.length < 10);

  let msg = '';
  if (!nome) msg = 'Informe seu nome.';
  else if (fone.length < 10) msg = 'Informe um WhatsApp com DDD.';
  else if (!aceite) msg = 'Para continuar, marque a autorização de contato.';
  if (msg) { erro.textContent = msg; erro.hidden = false; return; }
  erro.hidden = true;

  const partes = [
    'Olá! Vim pelo site da Livrise.',
    `Nome: ${nome}`,
    `WhatsApp: ${form.telefone.value}`,
  ];
  partes.push(`Perfil: ${form.perfil.value}`);
  partes.push(`Tipo de contrato: ${form.tipo.value}`);
  if (form.mensagem.value.trim()) partes.push(`Situação: ${form.mensagem.value.trim()}`);

  if (!WHATSAPP) {
    erro.textContent = 'O número de WhatsApp da Livrise ainda não foi configurado no site.';
    erro.hidden = false;
    return;
  }
  window.open(linkWhatsApp(partes.join('\n')), '_blank', 'noopener');
});

document.getElementById('ano').textContent = new Date().getFullYear();

// botões que já escolhem o tipo de contrato no formulário (ex.: "Quero vender meu carro financiado")
document.querySelectorAll('[data-tipo]').forEach((a) => {
  a.addEventListener('click', () => { document.getElementById('f-tipo').value = a.dataset.tipo; });
});

// abertura: some sozinha ao fim da animação e não aparece nas próximas visitas
const abertura = document.getElementById('abertura');
if (abertura && !document.documentElement.classList.contains('sem-abertura')) {
  try { localStorage.setItem('livrise-abertura', '1'); } catch (e) {}
  abertura.addEventListener('animationend', (e) => { if (e.target === abertura) abertura.remove(); });
} else if (abertura) {
  abertura.remove();
}
