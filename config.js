// ===== Configuración de la web (portada y visores) =====
// Completá estos datos y subí SOLO este archivo a GitHub.
window.RHR_CONFIG = {
  // Código de GoatCounter: si tu panel es https://rhr-interiores.goatcounter.com, poné "rhr-interiores"
  goatcounter: "rhr-interiores",

  // ID del formulario de Formspree: si tu endpoint es https://formspree.io/f/xabcdwxy, poné "xabcdwxy"
  // Si lo dejás vacío, los formularios mandan los datos por WhatsApp.
  formspree: "mdeerkdk",

  // WhatsApp con código de país, sin + ni espacios
  whatsapp: "59896071856"
};

// Preferencia local por navegador. Solo el enlace de equipo muestra el panel.
(function () {
  const key = 'rhr.excluirGA4';
  const flag = 'ga-disable-G-F2GNEEYPV1';
  const panel = new URLSearchParams(location.search).get('rhr') === 'equipo';
  let excluded = false;
  try { excluded = localStorage.getItem(key) === '1'; } catch (_) {}
  if (excluded || panel) window[flag] = true;
  window.addEventListener('storage', e => {
    if (e.key === key && e.newValue === '1') window[flag] = true;
  });
  if (!panel) return;
  document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.createElement('dialog');
    dialog.style.cssText = 'display:block;position:fixed;inset:0;margin:auto;width:min(90vw,420px);height:fit-content;max-height:90vh;overflow:auto;box-sizing:border-box;padding:28px;border:0;border-radius:16px;background:#faf8f4;color:#242924;font:16px/1.5 system-ui;text-align:left;box-shadow:0 10px 60px #0003';
    dialog.setAttribute('aria-label','Visitas del equipo de RHR');
    const title = document.createElement('strong');
    title.textContent = 'RHR · Visitas del equipo';
    const status = document.createElement('p');
    status.style.cssText = 'margin:16px 0;color:inherit;font:inherit';
    const button = document.createElement('button');
    button.type = 'button';
    button.style.cssText = 'background:#263e36;color:white;border:0;border-radius:8px;width:100%;padding:14px;font:inherit;cursor:pointer';
    const back = document.createElement('a');
    back.href = '/';
    back.textContent = 'Ir al sitio';
    back.style.cssText = 'display:block;text-align:center;margin-top:16px;text-decoration:underline;color:inherit';
    function update() {
      status.textContent = excluded
        ? 'Google Analytics ya no cuenta las visitas de este navegador. Recargá las otras pestañas de RHR que tengas abiertas.'
        : 'Google Analytics puede contar las visitas de este navegador. Podés excluirlas en este sitio aunque cambies de red.';
      button.textContent = excluded ? 'Volver a contar mis visitas' : 'Excluir mis visitas';
    }
    button.onclick = () => {
      try {
        if (excluded) localStorage.removeItem(key);
        else localStorage.setItem(key, '1');
        if ((localStorage.getItem(key) === '1') === excluded) throw Error();
        excluded = !excluded;
        update();
        back.focus();
      } catch (_) {
        status.textContent = 'No se guardó el cambio. Permití el almacenamiento del sitio y volvé a intentarlo.';
      }
    };
    update();
    dialog.append(title,status,button,back);
    document.body.appendChild(dialog);
    dialog.addEventListener('close', () => dialog.remove());
    dialog.showModal();
  }, {once:true});
})();

// Etiqueta de Google compartida por la portada y los visores 3D.
(function () {
  if (window['ga-disable-G-F2GNEEYPV1']) return;
  const src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TQLHKSXP';
  if (document.querySelector('script[src="' + src + '"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = src;
  document.head.appendChild(tag);
})();

// Eventos de RHR. Solo categorías predefinidas, sin datos de contacto.
document.addEventListener('DOMContentLoaded', function () {
  if (window['ga-disable-G-F2GNEEYPV1']) return;
  const project = location.pathname.split('/')[1];
  const page = ['living-y-home-office','muebles-de-bano-a-medida','placares-a-medida','cocinas-a-medida','cocina-3-0','reforma-cocina-en-u','escritorio-biblioteca','escritorio-home-office'].includes(project) ? project : 'portada';
  const byId = id => document.getElementById(id);
  const services = ['Cocina','Placar','Living o estudio','Mueble de baño','Otro proyecto'];
  const category = value => services.includes(value) ? value : page;
  function emit(name, detail) {
    try {
      window.gtag('event', name, {
        send_to: 'G-F2GNEEYPV1', proyecto: page, detalle: detail
      });
    } catch (_) { /* La medición no debe interrumpir el sitio. */ }
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('a,button');
    if (!el) return;
    if (page === 'living-y-home-office' && el.dataset.diseno) {
      emit('ver_diseno_living', el.dataset.diseno);
    } else if (page === 'living-y-home-office' && el.dataset.modelo) {
      emit('explorar_3d', el.dataset.modelo);
    } else if (page === 'muebles-de-bano-a-medida' && el.dataset.diseno) {
      emit('ver_diseno_bano', el.dataset.diseno);
    } else if (page === 'placares-a-medida' && el.dataset.diseno) {
      emit('ver_diseno_placar', el.dataset.diseno);
    } else if (page === 'cocinas-a-medida' && el.dataset.diseno) {
      emit('ver_diseno_cocina', el.dataset.diseno);
    } else if (page === 'cocinas-a-medida' && el.getAttribute('href') === '/cocina-3-0/') {
      emit('explorar_3d','cocina-3-0');
    } else if (el.hostname === 'wa.me') {
      emit('whatsapp_click', el.closest('footer') ? 'pie' :
        el.matches('.mobile-contact') ? 'flotante' : el.closest('form') ? 'formulario' : 'contacto');
    } else if (el.hostname === 'www.instagram.com') {
      emit('instagram_click','pie');
    } else if (el.id === 'ctaForm' || el.dataset.track === 'inicio pedir presupuesto' || el.dataset.service) {
      emit('presupuesto_click', category(el.dataset.service));
    }
  }, true);

  const form = byId('lf') || byId('leadForm');
  const done = byId('lfDone') || byId('leadDone');
  if (form && done) {
    let pending;
    form.addEventListener('submit', () => {
      pending = category(byId('fTipo')?.value);
    }, true);
    new MutationObserver(() => {
      if (!done.hidden && pending) {
        emit('generate_lead', pending);
        pending = null;
      }
    }).observe(done, {attributes:true, attributeFilter:['hidden']});
  }

  // Una comparación por carga, aunque se arrastre el control muchas veces.
  let compared = false;
  function compare() {
    if (!compared) emit('antes_despues', 'comparador');
    compared = true;
  }
  byId('cmp')?.addEventListener('pointerdown', compare);
  byId('cmp')?.addEventListener('input', compare);

  if (page === 'cocina-3-0' && typeof window.RHRTrack === 'function') {
    const original = window.RHRTrack;
    window.RHRTrack = function (name) {
      if (name === 'ver antes') compare();
      if (/^abrir /.test(name)) {
        const part = name.replace(/^abrir (grupo )?/, '');
        emit('apertura_3d', part === 'todo' ? 'todo' :
          /caj[oó]n/i.test(part) ? 'cajon' :
          /garrafa|especiero/i.test(part) ? 'extraible' :
          /electro|horno|microondas|heladera|freezer/i.test(part) ? 'electrodomestico' : 'puerta');
      }
      return original.apply(this, arguments);
    };
  }

  if (page === 'escritorio-biblioteca') {
    const pieces = [...document.querySelectorAll('[data-mover]')];
    const watch = new MutationObserver(changes => {
      const opened = new Set(changes.filter(c => c.oldValue === 'false' &&
        c.target.getAttribute('aria-pressed') === 'true').map(c => c.target));
      if (!opened.size) return;
      const first = [...opened][0];
      const kind = /caj[oó]n/i.test(first.getAttribute('aria-label')) ? 'cajon' : 'puerta';
      emit('apertura_3d', opened.size > 1 ? 'grupo_' + kind : kind);
    });
    pieces.forEach(b => watch.observe(b, {attributes:true, attributeOldValue:true, attributeFilter:['aria-pressed']}));
  }

  // Este selector alterna entre abrir y cerrar.
  byId('drawers')?.addEventListener('change', () => emit('interaccion_cajon_3d','selector'), true);
}, {once:true});
