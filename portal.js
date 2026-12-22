(() => {
"use strict";
const areas = {
  finanzas: {
    titulo: 'Finanzas e inversiones',
    imagen: 'finanzas',
    interes: 'Te interesa comparar costos, rendimientos y riesgos antes de decidir dónde invertir.',
    reto: '¿Le conviene a una productora de cacao comprar maquinaria o alquilarla?',
    practica: 'Proyecta cuánto vendería en cada escenario, calcula sus gastos y compara cuánto dinero le quedaría para operar.',
    oportunidad: 'Podrías evaluar proyectos de inversión en empresas, analizar créditos en una cooperativa o planificar el presupuesto de un emprendimiento.',
    cursos: 'Matemática Financiera, Presupuesto y Mercado de Valores.'
  },
  fintech: {
    titulo: 'Fintech y pagos digitales',
    imagen: 'pagos',
    interes: 'Te atrae usar tecnología para que más personas puedan pagar, cobrar y ahorrar con facilidad.',
    reto: '¿Cómo podría un pequeño comercio cobrar desde el celular sin confundir los pedidos?',
    practica: 'Diseña el recorrido de un pago con código QR. Piensa en cómo confirmar el monto, detectar errores y avisar a ambas partes cuando el pago se complete.',
    oportunidad: 'Podrías participar en el diseño de billeteras digitales o mejorar los servicios de pago de bancos, cooperativas y empresas de tecnología financiera.',
    cursos: 'Gestión App, Fintech I, Fintech II y Fintech III.'
  },
  negocios: {
    titulo: 'Emprendimiento digital',
    imagen: 'negocios',
    interes: 'Te entusiasma convertir una idea en un producto, conectar con clientes y probar cómo venderlo.',
    reto: '¿Cómo llevarías una marca de chocolate de El Oro a compradores de todo el país?',
    practica: 'Define a quién quieres llegar, elige un canal de venta y prueba una oferta. Compara las ventas con los costos de publicidad y envío.',
    oportunidad: 'Podrías crear una tienda en línea, coordinar ventas digitales en una empresa o desarrollar nuevos productos y canales de distribución.',
    cursos: 'Investigación de Mercado, Marketing Digital y Emprendimiento.'
  },
  datos: {
    titulo: 'Análisis de datos',
    imagen: 'datos',
    interes: 'Te gusta buscar patrones en la información y explicar qué indican para tomar mejores decisiones.',
    reto: '¿Por qué aumentaron las visitas a una tienda virtual, pero bajaron las compras?',
    practica: 'Compara los pasos que completan los visitantes desde que ven un producto hasta que pagan. Muestra en un gráfico dónde abandonan la compra y propone una mejora.',
    oportunidad: 'Podrías analizar el comportamiento de clientes, preparar proyecciones de ventas o crear tableros de indicadores para equipos comerciales y financieros.',
    cursos: 'Estadística, Minería de Datos Empresariales e Inteligencia de Negocios.'
  }
};

const preguntas = [
  {
    titulo: 'Una tienda de Machala quiere vender en línea. ¿Qué te gustaría hacer?',
    opciones: [
      ['finanzas', 'Calcular cuánto necesita invertir para empezar.'],
      ['fintech', 'Buscar una forma sencilla y segura de cobrar.'],
      ['negocios', 'Diseñar una oferta para atraer a sus primeros clientes.'],
      ['datos', 'Descubrir qué productos se venden mejor y cuándo.']
    ]
  },
  {
    titulo: 'En una feria de proyectos, ¿a qué taller entrarías primero?',
    opciones: [
      ['datos', 'Contar una historia con gráficos de ventas.'],
      ['negocios', 'Convertir una idea en una tienda virtual.'],
      ['finanzas', 'Comparar dos proyectos y decidir cuál financiar.'],
      ['fintech', 'Crear el prototipo de una billetera digital.']
    ]
  },
  {
    titulo: 'Una cooperativa quiere llegar a más jóvenes. ¿Qué reto te atrae?',
    opciones: [
      ['fintech', 'Simplificar las transferencias desde el celular.'],
      ['datos', 'Analizar encuestas para detectar necesidades comunes.'],
      ['negocios', 'Probar una campaña para dar a conocer sus servicios.'],
      ['finanzas', 'Evaluar si es viable ofrecer un nuevo plan de ahorro.']
    ]
  },
  {
    titulo: 'Trabajas con una marca de café. ¿Qué pregunta te da más curiosidad?',
    opciones: [
      ['negocios', '¿Quién compraría una suscripción mensual de café?'],
      ['finanzas', '¿Cuántas ventas cubrirían el costo de una máquina?'],
      ['datos', '¿Qué tienen en común los clientes que vuelven?'],
      ['fintech', '¿Cómo se podrían automatizar los cobros mensuales?']
    ]
  },
  {
    titulo: 'Al terminar un proyecto en equipo, ¿qué te gustaría presentar?',
    opciones: [
      ['finanzas', 'Un presupuesto que muestre si el proyecto es rentable.'],
      ['datos', 'Un tablero que explique los cambios en las ventas.'],
      ['fintech', 'Una demostración de pagos con código QR.'],
      ['negocios', 'Un plan para lanzar un producto en redes sociales.']
    ]
  }
];

function recomendar(respuestas) {
  if (respuestas.length !== preguntas.length ||
      preguntas.some((p,i) => !p.opciones.some(([area]) => area === respuestas[i]))) {
    throw new Error('Responde todas las preguntas antes de ver tu resultado.');
  }
  const puntos = Object.fromEntries(Object.keys(areas).map(k => [k,0]));
  respuestas.forEach(area => puntos[area]++);
  const mayor = Math.max(...Object.values(puntos));
  return Object.entries(puntos).filter(([,cantidad]) => cantidad === mayor)
    .map(([id,cantidad]) => ({id,cantidad}));
}

const select = selector => document.querySelector(selector);
const icon = name => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const menu = select('#menu');
const nav = select('#navegacion');
const navLinks = document.querySelectorAll('nav a, .nav-cta');
const sections = Array.from(navLinks, link => select(link.hash));

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  nav.classList.toggle('active', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('active')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('active')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) toggleMenu(false);
});
matchMedia('(min-width: 1041px)').addEventListener('change', () => toggleMenu(false));
function trackSection() {
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= Math.max(innerHeight * 0.3, 105)) current = index;
  });
  if (Math.ceil(innerHeight + scrollY) >= document.documentElement.scrollHeight - 2) current = sections.length-1;
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', trackSection, {passive:true});
window.addEventListener('resize', trackSection);
trackSection();

function openModal(dialog) {
  dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[data-close]').focus({preventScroll:true});
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right ||
        e.clientY < bounds.top || e.clientY > bounds.bottom) dialog.close();
  });
});

const semesters = [
  ['Contabilidad I', 'Legislación Empresarial', 'Cálculo I', 'Escritura Académica', 'Introducción a la Economía', 'Deontología Financiera'],
  ['Contabilidad II (Costos)', 'Herramientas Tecnológicas', 'Cálculo II', 'Creatividad y Desarrollo de Habilidades Digitales', 'Microeconomía', 'Introducción a los Sistemas Financieros'],
  ['Contabilidad III (Financiera)', 'Introducción a las Finanzas', 'Matemática Financiera', 'Inglés Técnico', 'Macroeconomía', 'Estadística'],
  ['Administración Financiera', 'Presupuesto', 'Diseño y Formulación de Proyectos de Inversión', 'Inglés Aplicado', 'Gestión App', 'Fintech I'],
  ['Marketing', 'Investigación de Mercado', 'Finanzas Corporativas I', 'Auditoría Financiera', 'Innovación y Creatividad en los Negocios Digitales', 'Fintech II'],
  ['Incubación y Aceleración de Negocios', 'Metodología de la Investigación', 'Finanzas Corporativas II', 'Auditoría Aplicada a los Negocios Digitales', 'Ecosistemas Digitales de Negocios', 'Fintech III'],
  ['Mercado de Valores', 'Titulación I', 'Minería de Datos Empresariales', 'Marketing Digital', 'Diseño y Gestión de Negocios Digitales I', 'Emprendimiento'],
  ['Criptoinversiones', 'Titulación II', 'Ciberseguridad', 'Inteligencia de Negocios', 'Diseño y Gestión de Negocios Digitales II']
];
const periods = select('.periods');
periods.innerHTML = semesters.map((_,i) =>
  `<button type="button" aria-label="Semestre ${i+1}" data-period="${i}">${i+1}</button>`
).join('');
function showPeriod(index) {
  Array.from(periods.children).forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
  const activity = index === 5 ? 'Servicio comunitario' : index === 6 ? 'Práctica preprofesional laboral' : '';
  select('.courses').innerHTML = `<strong>Semestre ${index+1}</strong>
    <ul>${semesters[index].map(item => `<li>${item}</li>`).join('')}</ul>
    ${activity ? `<p>${activity}</p>` : ''}`;
}
periods.addEventListener('click', e => {
  const period = e.target.closest('[data-period]');
  if (period) showPeriod(Number(period.dataset.period));
});
showPeriod(0);
document.querySelectorAll('[data-plan]').forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => openModal(select('#plan')));
});

const cards = select('#tarjetas');
cards.innerHTML = Object.entries(areas).map(([id,area]) =>
  `<button class="card" type="button" data-area="${id}" aria-haspopup="dialog">
    <img width="623" height="623" src="media/${area.imagen}.webp" alt="">
    <span class="caption"><span>${area.titulo}</span><span class="more">${icon('plus')}</span></span>
  </button>`).join('');

function openArea(id, fromResult) {
  const area = areas[id];
  const detail = select('#detalle');
  select('#area-texto').innerHTML = `
    <p class="eyebrow">Área profesional</p>
    <h2 id="detalle-titulo">${area.titulo}</h2>
    <div class="example"><h3>${area.reto}</h3><p>${area.practica}</p></div>
    <h3>Oportunidades profesionales</h3><p>${area.oportunidad}</p>
    <h3>Asignaturas relacionadas</h3><p>${area.cursos}</p>
    ${fromResult ? '<button class="btn navy" id="volver">Volver al resultado</button>' :
      `<a class="btn yellow" href="#test" id="ir-test">${icon('compass')}${paso === preguntas.length ? 'Ver mi resultado' : paso === 0 ? 'Hacer el test vocacional' : 'Continuar el test'}</a>`}`;
  detail.querySelector('.btn').addEventListener('click', () => detail.close());
  openModal(detail);
}
document.addEventListener('click', e => {
  const area = e.target.closest('[data-area]');
  if (area) openArea(area.dataset.area, !!area.closest('.quiz'));
});

// Las elecciones solo viven en este módulo durante la visita.
const quiz = select('#cuestionario');
let paso = 0;
let respuestas = [];
function focusStep() {
  quiz.querySelector('h3').focus({preventScroll:true});
  const rect = quiz.getBoundingClientRect();
  if (rect.bottom > innerHeight - 12 || rect.top < select('header').offsetHeight + 10) {
    quiz.scrollIntoView({block:'start', behavior:'instant'});
  }
}
function showQuestion(moveFocus = true) {
  const pregunta = preguntas[paso];
  const anterior = respuestas[paso];
  quiz.innerHTML = `
    <div class="quiz-bar"><span>Pregunta ${paso+1} de ${preguntas.length}</span>
    <div class="progress" aria-hidden="true">${preguntas.map((_,i) => `<i class="${i<=paso?'lit':''}"></i>`).join('')}</div></div>
    <h3 tabindex="-1" id="pregunta">${pregunta.titulo}</h3>
    <div class="options" role="radiogroup" aria-labelledby="pregunta">${pregunta.opciones.map(([clave,texto]) => `
      <label><input type="radio" name="opcion" value="${clave}" ${anterior === clave ? 'checked' : ''}><span>${texto}</span></label>`).join('')}
    </div>
    <div class="quiz-controls">
      ${paso ? '<button class="back" type="button">Atrás</button>' : ''}
      <button class="btn yellow next" type="button" ${anterior ? '' : 'disabled'}>${paso === preguntas.length-1 ? 'Ver mi resultado' : 'Siguiente'}</button>
    </div>`;
  quiz.querySelector('.options').addEventListener('change', e => {
    respuestas[paso] = e.target.value;
    quiz.querySelector('.next').disabled = false;
  });
  quiz.querySelector('.next').addEventListener('click', () => {
    if (!respuestas[paso]) return;
    paso++;
    if (paso < preguntas.length) showQuestion();
    else showResult();
  });
  quiz.querySelector('.back')?.addEventListener('click', () => {
    paso--;
    showQuestion();
  });
  if (moveFocus) focusStep();
}
function showResult() {
  const favoritos = recomendar(respuestas);
  quiz.innerHTML = `
    <div class="quiz-bar">Tu resultado</div>
    <h3 tabindex="-1">${favoritos.length === 1 ? 'Tu mayor afinidad' : 'Dos áreas con la misma afinidad'}</h3>
    ${favoritos.map(({id, cantidad}) => `<div class="recommendation">
      <button type="button" data-area="${id}" aria-haspopup="dialog">${areas[id].titulo} ${icon('plus')}</button>
      <strong>${cantidad} de ${preguntas.length} elecciones</strong><p>${areas[id].interes}</p>
    </div>`).join('')}
    <p class="explain">Cada elección suma un punto a un área. El resultado es orientativo y no influye en tu admisión.</p>
    <div class="quiz-controls"><button class="back">Atrás</button><button class="btn yellow restart">${icon('repeat')}Repetir el test</button></div>`;
  quiz.querySelector('.restart').addEventListener('click', () => {
    paso = 0;
    respuestas = [];
    showQuestion();
  });
  quiz.querySelector('.back').addEventListener('click', () => {
    paso--;
    showQuestion();
  });
  focusStep();
}
showQuestion(false);

const copyStatus = select('.copy-status');
select('[data-share]').addEventListener('click', () => {
  copyStatus.textContent = '';
  openModal(select('#compartir'));
});
select('#copiar').addEventListener('click', async () => {
  const msg = select('#mensaje');
  try {
    await navigator.clipboard.writeText(msg.innerText);
    copyStatus.textContent = 'Mensaje copiado. Puedes pegarlo en WhatsApp.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(msg);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    copyStatus.textContent = 'Texto seleccionado. Usa la opción Copiar del dispositivo.';
  }
});

})();

// Estadísticas opcionales para el portal de admisiones de FND.
(() => {
  'use strict';
  const base = 'https://maribelramirez23.github.io/fnd-utmach/';
  if (location.origin !== new URL(base).origin ||
      !['/fnd-utmach/', '/fnd-utmach/index.html'].includes(location.pathname)) return;

  const id = 'G-EXMBEBXCEX';
  const clave = 'fnd-utmach:estadisticas:v1';
  const dias = 90;
  const vigencia = dias * 86400;
  const bloqueo = 'ga-disable-' + id;
  const pie = document.querySelector('footer .wrap');
  if (!pie || document.getElementById('fnd-privacidad')) return;
  let activa = false;
  let instalada = false;
  let caducidad;
  let iniciado = false;
  let terminado = false;
  window[bloqueo] = true;

  // La preferencia se guarda en el navegador y se puede cambiar en el pie de página.
  const css = document.createElement('style');
  css.textContent = `
    #fnd-privacidad{background:#f2f6fc;color:#081f42;border-block:1px solid #dae2ec}
    #fnd-privacidad .wrap{display:flex;align-items:center;justify-content:space-between;gap:1.3rem;padding-block:.9rem}
    #fnd-privacidad p{font-size:.93rem;line-height:1.45;max-width:56rem}
    #fnd-privacidad a,#fnd-ajustes{text-decoration:underline;text-underline-offset:3px}
    #fnd-privacidad .decidir{display:flex;gap:.65rem;flex-shrink:0}
    #fnd-privacidad button{font-weight:700;font-size:.94rem;border:1px solid #081f42;color:#081f42;background:white;min-height:44px;padding:.55rem 1.1rem;border-radius:.65rem;flex:1}
    #fnd-privacidad button:hover,#fnd-privacidad button:focus-visible{background:#ffce22}
    #fnd-ajustes{color:#fff;font-size:.9rem;min-height:44px}
    footer #fnd-privacidad{margin-top:.7rem;border-radius:.75rem}
    footer #fnd-privacidad .wrap{width:calc(100% - 2rem)}
    @media(max-width:850px){#fnd-privacidad .wrap{display:block}#fnd-privacidad p{font-size:.87rem}
      #fnd-privacidad .decidir{margin-top:.75rem;max-width:23rem}#fnd-privacidad button{padding:.48rem .65rem}}
  `;
  document.head.append(css);
  const panel = document.createElement('aside');
  panel.id = 'fnd-privacidad';
  panel.setAttribute('aria-label', 'Estadísticas opcionales');
  panel.hidden = true;
  panel.innerHTML = `<div class="wrap">
    <p><strong>¿Nos ayudas a mejorar el portal?</strong> Con tu permiso, Google Analytics usa cookies para contar visitas y saber qué secciones y enlaces consultas. No enviamos tus respuestas ni el resultado del test. Puedes cambiar tu decisión al pie de la página.
    <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener noreferrer">Cómo usa Google los datos</a></p>
    <div class="decidir"><button type="button" data-si>Aceptar</button><button type="button" data-no>Rechazar</button></div>
  </div>`;
  document.querySelector('header').after(panel);
  const ajustes = document.createElement('button');
  ajustes.type = 'button';
  ajustes.id = 'fnd-ajustes';
  ajustes.setAttribute('aria-controls', panel.id);
  pie.append(ajustes);

  function leer() {
    try {
      const valor = JSON.parse(localStorage.getItem(clave));
      if (typeof valor?.permitir === 'boolean' && Number.isFinite(valor.hasta) &&
          valor.hasta > Date.now()) return valor;
    } catch { /* El navegador puede impedir el almacenamiento. */ }
    return null;
  }

  // Solo se transmiten nombres de eventos definidos aquí. No se leen los valores del test.
  function gtag() { window.dataLayer.push(arguments); }
  function contar(nombre) {
    if (activa) gtag('event', nombre, {send_to: id});
  }

  function instalar() {
    window.dataLayer = window.dataLayer || [];
    const opciones = {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: 'none', cookie_path: '/fnd-utmach/', cookie_prefix: 'fnd',
      cookie_expires: vigencia, cookie_update: false, cookie_flags: 'SameSite=Lax;Secure',
      page_location: base, page_referrer: '', page_title: 'Finanzas y Negocios Digitales | UTMACH'
    };
    // Conservar el origen y solo las etiquetas de campaña previstas, sin rutas ni texto libre.
    try {
      const origen = new URL(document.referrer);
      if (['https:', 'http:'].includes(origen.protocol)) opciones.page_referrer = origen.origin + '/';
    } catch { /* Acceso directo. */ }
    const parametros = new URLSearchParams(location.search);
    const etiquetas = {
      source: ['whatsapp', 'facebook', 'instagram', 'tiktok', 'utmach', 'qr', 'correo', 'youtube'],
      medium: ['social', 'mensajeria', 'referral', 'email', 'qr', 'organic', 'chat'],
      campaign: ['admisiones', 'admisiones_fnd', 'fnd', 'fnd_utmach']
    };
    for (const [tipo, permitidos] of Object.entries(etiquetas)) {
      const codigo = parametros.get('utm_' + tipo)?.toLowerCase();
      if (permitidos.includes(codigo)) opciones[tipo === 'campaign' ? 'campaign_name' : 'campaign_' + tipo] = codigo;
    }
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, opciones);
    const etiqueta = document.createElement('script');
    etiqueta.async = true;
    etiqueta.referrerPolicy = 'no-referrer';
    etiqueta.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(etiqueta);
  }

  // Una sección cuenta una vez por carga si permanece visible durante al menos 1,2 s.
  const vistas = new Set();
  const pendientes = new Map();
  const secciones = ['carrera', 'areas', 'test', 'preguntas', 'postular'];
  const encabezado = document.querySelector('header');
  function visible(elemento) {
    if (!activa || document.hidden || document.querySelector('dialog[open]')) return false;
    const r = elemento.getBoundingClientRect();
    const alto = encabezado.offsetHeight;
    const parte = Math.min(innerHeight, r.bottom) - Math.max(alto, r.top);
    return parte > 0 && parte >= .35 * Math.min(r.height, innerHeight - alto);
  }
  function revisar() {
    for (const nombre of secciones) {
      if (vistas.has(nombre)) continue;
      const seccion = document.getElementById(nombre);
      if (!seccion || !visible(seccion)) {
        clearTimeout(pendientes.get(nombre));
        pendientes.delete(nombre);
      } else if (!pendientes.has(nombre)) {
        pendientes.set(nombre, setTimeout(() => {
          pendientes.delete(nombre);
          if (!visible(seccion)) return;
          vistas.add(nombre);
          contar('seccion_' + nombre);
        }, 1200));
      }
    }
  }

  function registrarInteracciones() {
    window.addEventListener('scroll', revisar, {passive:true});
    window.addEventListener('resize', revisar);
    document.addEventListener('visibilitychange', revisar);
    const observador = new MutationObserver(revisar);
    document.querySelectorAll('dialog').forEach(d => observador.observe(d, {attributes:true, attributeFilter:['open']}));
    const enlaces = [
      ['a.nav-cta', 'clic_como_postular'],
      ['.hero a[href="#test"]', 'clic_hacer_test'],
      ['[data-plan]', 'plan_estudios'],
      ['#plan a[href$=".pdf"]', 'clic_malla_pdf'],
      ['a[href="https://admision.utmachala.edu.ec/"]', 'clic_admision_utmach'],
      ['a[href="https://admision.educacion.gob.ec/"]', 'clic_registro_nacional'],
      ['a.guide', 'clic_manual_admision'],
      ['a.contact', 'clic_correo_carrera'],
      ['a.faculty', 'clic_facultad'],
      ['[data-share]', 'ficha_whatsapp'],
      ['#copiar', 'clic_copiar_ficha']
    ];
    document.addEventListener('click', e => {
      if (!activa) return;
      const boton = e.target.closest('button, a');
      if (!boton) return;
      const area = boton.dataset.area;
      if (boton.closest('#tarjetas') && ['finanzas','fintech','negocios','datos'].includes(area)) {
        contar('area_' + area);
      } else if (boton.closest('#plan') && /^[0-7]$/.test(boton.dataset.period)) {
        contar('semestre_' + (Number(boton.dataset.period) + 1));
      } else {
        const enlace = enlaces.find(([selector]) => boton.matches(selector));
        if (enlace) contar(enlace[1]);
      }
    });
    const temas = ['modalidad', 'presencialidad', 'duracion_titulo', 'materias', 'test', 'fechas_requisitos'];
    document.querySelectorAll('#preguntas details').forEach((item, i) => {
      item.addEventListener('toggle', () => {
        if (item.open && temas[i]) contar('faq_' + temas[i]);
        revisar();
      });
    });

    const test = document.getElementById('cuestionario');

    test.addEventListener('change', e => {
      if (!activa || iniciado || !e.target.closest('.options')) return;
      iniciado = true;
      contar('test_inicio');
    });
    test.addEventListener('click', e => {
      if (e.target.closest('.restart')) iniciado = terminado = false;
    }, true);
    new MutationObserver(() => {
      if (activa && iniciado && !terminado && test.querySelector('.recommendation')) {
        terminado = true;
        contar('test_fin');
      }
      revisar();
    }).observe(test, {childList:true});
  }

  function aplicar(eleccion) {
    clearTimeout(caducidad);
    const privada = navigator.globalPrivacyControl === true;
    activa = !privada && eleccion?.permitir === true;
    window[bloqueo] = !activa;
    panel.hidden = privada || !!eleccion;
    ajustes.setAttribute('aria-expanded', String(!panel.hidden));
    ajustes.textContent = privada ? 'Estadísticas desactivadas por tu navegador' :
      'Preferencias de estadísticas' + (eleccion ? (activa ? ' · Activas' : ' · Desactivadas') : '');
    ajustes.disabled = privada;
    if (activa && !instalada) {
      instalada = true;
      instalar();
      registrarInteracciones();
    } else if (!activa) {
      iniciado = terminado = false;
      // Eliminar solo las cookies de esta carrera, incluso si el permiso caducó.
      try {
        for (const parte of document.cookie.split(';')) {
          const nombre = parte.trim().split('=')[0];
          if (/^fnd_+ga(?:_|$)/.test(nombre)) {
            document.cookie = nombre + '=; Max-Age=0; Path=/fnd-utmach/; Secure; SameSite=Lax';
          }
        }
      } catch { /* Almacenamiento bloqueado. */ }
    }
    if (eleccion) {
      const comprobar = () => {
        const restante = eleccion.hasta - Date.now();
        if (restante <= 0) aplicar(null);
        else caducidad = setTimeout(comprobar, Math.min(restante, 86400000));
      };
      comprobar();
    }
    revisar();
  }

  ajustes.addEventListener('click', () => {
    pie.append(panel);
    panel.hidden = false;
    ajustes.setAttribute('aria-expanded', 'true');
    panel.querySelector('button').focus();
  });
  panel.addEventListener('click', e => {
    if (!e.target.matches('button')) return;
    const eleccion = {permitir:e.target.hasAttribute('data-si'), hasta:Date.now() + vigencia * 1000};
    try { localStorage.setItem(clave, JSON.stringify(eleccion)); } catch { /* Solo esta visita. */ }
    aplicar(eleccion);
    if (pie.contains(panel)) ajustes.focus();
  });
  window.addEventListener('storage', e => {
    if (e.key === clave || e.key === null) aplicar(leer());
  });
  window.addEventListener('pageshow', e => { if (e.persisted) aplicar(leer()); });
  aplicar(leer());
})();
