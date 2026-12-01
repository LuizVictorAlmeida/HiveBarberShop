const CONFIG = {
  whatsapp: '5511978367936', // WhatsApp real da Hive Barbershop
  whatsappTattoo: '5511978367936', // Troque aqui quando tiver o WhatsApp direto do irmão tatuador!
  mensagemPadrao: 'Olá! Vim pelo site da Hive Barbershop e gostaria de tirar uma dúvida.'
};

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    const targetNum = document.body.classList.contains('tattoo-page') ? CONFIG.whatsappTattoo : CONFIG.whatsapp;
    btn.href = `https://wa.me/${targetNum}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  // 1. Filtro de categorias dos serviços (Altegio)
  const fTabs = document.querySelectorAll('.f-tab');
  const sCards = document.querySelectorAll('.service-card');
  fTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      fTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      sCards.forEach((c) => {
        const show = cat === 'todos' || c.dataset.cat === cat;
        c.classList.toggle('hidden', !show);
        if (show) c.classList.add('visible');
      });
    });
  });

  // 2. Carrinho da Loja Hive (Upgrade Intermediário)
  const cart = new Map();
  const drawer = document.getElementById('cart-drawer');
  const countEl = document.getElementById('cart-count');
  const prevEl = document.getElementById('cart-items-preview');
  const totalEl = document.getElementById('cart-total');
  const checkoutEl = document.getElementById('cart-checkout');
  const clearBtn = document.getElementById('cart-clear');

  function renderCart() {
    if (!drawer) return;
    let totalQty = 0;
    let totalPrice = 0;
    const parts = [];
    const lines = [];

    cart.forEach((item) => {
      totalQty += item.qty;
      totalPrice += item.qty * item.price;
      parts.push(`${item.qty}x ${item.name}`);
      lines.push(`- ${item.qty}x ${item.name} (R$ ${item.qty * item.price})`);
    });

    drawer.classList.toggle('hidden', totalQty === 0);
    if (totalQty === 0) return;

    countEl.textContent = String(totalQty);
    prevEl.textContent = parts.join(' · ');
    totalEl.textContent = `R$ ${totalPrice}`;
    const msg = `Olá! Vim pela Loja do site da Hive Barbershop e quero separar estes produtos:\n${lines.join('\n')}\n\nTotal estimado: R$ ${totalPrice}\nPosso retirar no balcão?`;
    checkoutEl.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll('.js-add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const curr = cart.get(id) || { name, price, qty: 0 };
      curr.qty += 1;
      cart.set(id, curr);
      btn.textContent = `✓ Adicionado (${curr.qty})`;
      renderCart();
    });
  });

  clearBtn?.addEventListener('click', () => {
    cart.clear();
    document.querySelectorAll('.js-add-cart').forEach((b) => { b.textContent = '+ Adicionar'; });
    renderCart();
  });

  // 3. Orçamento interativo da página Tattoo
  const tattooForm = document.getElementById('form-tattoo');
  if (tattooForm) {
    tattooForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('t-nome').value.trim();
      const estilo = document.getElementById('t-estilo').value;
      const tam = document.getElementById('t-tamanho').value;
      const local = document.getElementById('t-local').value.trim();
      const ideia = document.getElementById('t-ideia').value.trim();

      const msg = `Olá! Vim pelo site da Hive Tattoo Studio e quero pedir um orçamento:\n\n👤 Nome: ${nome}\n🎨 Estilo: ${estilo}\n📏 Tamanho: ${tam}\n📍 Local do corpo: ${local}${ideia ? `\n💡 Ideia: ${ideia}` : ''}\n\nPosso mandar fotos de referência por aqui?`;
      window.open(`https://wa.me/${CONFIG.whatsappTattoo}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // 4. Menu Mobile + Reveal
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
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
