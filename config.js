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

// Etiqueta de Google compartida por la portada y los visores 3D.
(function () {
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
