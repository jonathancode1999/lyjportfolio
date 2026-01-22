(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const data = window.LYJ || {};
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const nombre = fd.get('nombre') || '';
      const proyecto = fd.get('proyecto') || '';
      const mensaje = fd.get('mensaje') || '';
      const text = `Hola LYJ! Soy ${nombre}.
Necesito: ${proyecto}.
Mensaje: ${mensaje}`;
      const num = (data.whatsappNumber || '').replace(/\D/g,'');
      const url = num ? `https://wa.me/${num}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    });
  }
})();