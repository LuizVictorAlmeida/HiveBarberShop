const CONFIG = {
  whatsapp: '5511978367936', // WhatsApp real da Hive Barbershop
  mensagemPadrao: 'Olá! Vim pelo site da Hive Barbershop e gostaria de agendar um horário.'
};

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
