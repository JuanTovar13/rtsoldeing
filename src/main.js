import { RTLINK_SOLICITUD, ANIO_INICIO, CORREO, SEDES, CLIENTES } from './config.js';

const $$ = (sel) => document.querySelectorAll(sel);

// Enlaces a RT Link (se abren en otra pestaña para no perder la página)
$$('[data-rtlink]').forEach((a) => {
  a.href = RTLINK_SOLICITUD;
  a.target = '_blank';
  a.rel = 'noopener';
});

// WhatsApp por sede
const waMsg = encodeURIComponent('Hola RT Soluciones de Ingeniería, quisiera información sobre sus servicios.');
$$('[data-wa]').forEach((a) => {
  const sede = SEDES[a.dataset.wa];
  a.href = `https://wa.me/${sede.whatsapp}?text=${waMsg}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Correo con asunto general y una guía corta para que digan qué necesitan y cómo contactarlos
const mailAsunto = 'Mensaje desde la página web';
const mailCuerpo = [
  'Hola, RT Soluciones de Ingeniería:',
  '',
  'Les escribo por: (cotización, proyecto, servicio técnico, proveedor, hoja de vida u otro)',
  '',
  '',
  '',
  'Nombre:',
  'Empresa:',
  'Teléfono:',
  'Ciudad:',
].join('\r\n');
$$('[data-mail]').forEach((a) => {
  a.href = `mailto:${CORREO}?subject=${encodeURIComponent(mailAsunto)}&body=${encodeURIComponent(mailCuerpo)}`;
});

// Años de experiencia calculados desde el inicio
const anios = new Date().getFullYear() - ANIO_INICIO;
$$('[data-anios]').forEach((el) => (el.textContent = `${anios}+`));
$$('[data-anios-num]').forEach((el) => (el.textContent = String(anios)));
$$('[data-anio]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

// Clientes
if (CLIENTES.length) {
  const ul = document.querySelector('#clientes .logos');
  for (const c of CLIENTES) {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = c.logo;
    img.alt = c.nombre;
    img.title = c.nombre;
    img.loading = 'lazy';
    if (c.invertir) img.classList.add('invertir');
    li.append(img);
    ul.append(li);
  }
  document.getElementById('clientes').hidden = false;
}

// El video de obra se reproduce (sin sonido) solo mientras está a la vista
const video = document.querySelector('.gallery__video video');
if (video && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.4 }).observe(video);
}

// Menú móvil
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menu.classList.toggle('is-open', open);
};
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));

// Botón flotante de WhatsApp
const waBtn = document.querySelector('.wa-float__btn');
const waMenu = document.getElementById('wa-menu');
waBtn.addEventListener('click', () => {
  const open = waMenu.hidden;
  waMenu.hidden = !open;
  waBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.wa-float')) {
    waMenu.hidden = true;
    waBtn.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMenu(false);
    waMenu.hidden = true;
    waBtn.setAttribute('aria-expanded', 'false');
  }
});

// Sombra del encabezado al desplazarse
const top = document.getElementById('top');
const onScroll = () => top.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
