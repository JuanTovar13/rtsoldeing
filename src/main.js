import { RTLINK_SOLICITUD, ANIO_INICIO, CORREO, SEDES, SECTORES_CLIENTES, PROYECTOS, TIPOS_PROYECTO } from './config.js';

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

// Proyectos con filtro por tipo
{
  const lista = document.querySelector('#proyectos .proyectos');
  const filtros = document.querySelector('#proyectos .filtros');
  for (const pr of PROYECTOS) {
    const li = document.createElement('li');
    li.className = 'proyecto';
    li.dataset.tipo = pr.tipo;
    li.innerHTML = '<figure><img loading="lazy" decoding="async"><figcaption><span class="proyecto__tipo"></span><strong></strong><span class="proyecto__lugar"></span></figcaption></figure>';
    const img = li.querySelector('img');
    img.src = pr.foto;
    img.alt = pr.alt;
    li.querySelector('.proyecto__tipo').textContent = TIPOS_PROYECTO[pr.tipo];
    li.querySelector('strong').textContent = pr.titulo;
    li.querySelector('.proyecto__lugar').textContent = pr.lugar;
    lista.append(li);
  }
  const usados = Object.keys(TIPOS_PROYECTO).filter((t) => PROYECTOS.some((pr) => pr.tipo === t));
  const botones = [['todos', 'Todos'], ...usados.map((t) => [t, TIPOS_PROYECTO[t]])].map(([tipo, texto]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.tipo = tipo;
    // En el celular se muestra solo la primera palabra ("Seguridad", "Montajes") para que quepan sin cortarse
    const corto = texto.split(' ')[0];
    if (corto !== texto) {
      b.innerHTML = '<span class="f-corto"></span><span class="f-largo"></span>';
      b.firstChild.textContent = corto;
      b.lastChild.textContent = texto;
      b.setAttribute('aria-label', texto);
    } else {
      b.textContent = texto;
    }
    b.setAttribute('aria-pressed', String(tipo === 'todos'));
    filtros.append(b);
    return b;
  });
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    botones.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    lista.querySelectorAll('.proyecto').forEach((li) => {
      li.hidden = b.dataset.tipo !== 'todos' && li.dataset.tipo !== b.dataset.tipo;
    });
    ajustarFilas();
    lista.scrollTo({ left: 0, behavior: 'instant' });
    actualizarFlechas();
  });

  // Con pocos proyectos visibles basta una fila
  const columnasVisibles = () => (matchMedia('(max-width: 640px)').matches ? 2 : matchMedia('(max-width: 960px)').matches ? 2 : 4);
  const ajustarFilas = () => {
    const visibles = lista.querySelectorAll('.proyecto:not([hidden])').length;
    lista.classList.toggle('una-fila', visibles <= columnasVisibles());
  };

  // Flechas: avanzan una pantalla y se desactivan en los extremos
  const flechas = document.querySelectorAll('#proyectos .flecha');
  const actualizarFlechas = () => {
    const max = lista.scrollWidth - lista.clientWidth - 8;
    flechas[0].disabled = lista.scrollLeft <= 8;
    flechas[1].disabled = lista.scrollLeft >= max;
  };
  flechas.forEach((f) => f.addEventListener('click', () => lista.scrollBy({ left: Number(f.dataset.dir) * lista.clientWidth * 0.9 })));
  lista.addEventListener('scroll', actualizarFlechas, { passive: true });

  // Arrastrar la lista con el mouse (en pantallas táctiles ya se desliza con el dedo)
  let arrastre = null;
  lista.querySelectorAll('img').forEach((img) => (img.draggable = false));
  lista.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    arrastre = { x: e.clientX, left: lista.scrollLeft, movido: false, ultimoX: e.clientX, ultimoT: performance.now(), vel: 0 };
  });
  lista.addEventListener('pointermove', (e) => {
    if (!arrastre) return;
    const dx = e.clientX - arrastre.x;
    if (!arrastre.movido && Math.abs(dx) < 5) return;
    if (!arrastre.movido) {
      arrastre.movido = true;
      lista.setPointerCapture(e.pointerId);
      lista.classList.add('arrastrando');
    }
    const t = performance.now();
    arrastre.vel = (e.clientX - arrastre.ultimoX) / Math.max(t - arrastre.ultimoT, 1);
    arrastre.ultimoX = e.clientX;
    arrastre.ultimoT = t;
    lista.scrollLeft = arrastre.left - dx;
  });
  const soltar = () => {
    if (!arrastre) return;
    const { movido, vel } = arrastre;
    arrastre = null;
    if (!movido) return;
    lista.classList.remove('arrastrando');
    // Un pequeño impulso según la velocidad del gesto; luego el carrusel se acomoda en una tarjeta
    lista.scrollBy({ left: -vel * 250 });
    // Evita que el clic final del arrastre abra o active algo dentro de la tarjeta
    lista.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
  };
  lista.addEventListener('pointerup', soltar);
  lista.addEventListener('pointercancel', soltar);
  window.addEventListener('resize', () => { ajustarFilas(); actualizarFlechas(); });
  ajustarFilas();
  actualizarFlechas();
}

// Clientes
// Clientes agrupados por sector
if (SECTORES_CLIENTES.some((s) => s.clientes.length)) {
  const cont = document.querySelector('#clientes .sectores');
  for (const s of SECTORES_CLIENTES) {
    if (!s.clientes.length) continue;
    const bloque = document.createElement('div');
    bloque.className = 'sector';
    const h3 = document.createElement('h3');
    h3.textContent = s.sector;
    const ul = document.createElement('ul');
    ul.className = 'logos';
    ul.setAttribute('aria-label', `Clientes del sector ${s.sector}`);
    for (const cl of s.clientes) {
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = cl.logo;
      img.alt = cl.nombre;
      img.title = cl.nombre;
      img.loading = 'lazy';
      img.decoding = 'async';
      li.append(img);
      ul.append(li);
    }
    bloque.append(h3, ul);
    cont.append(bloque);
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
