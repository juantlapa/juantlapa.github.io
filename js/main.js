/* ─── i18n ─────────────────────────────────────────────── */

const translations = {
  es: {
    navAbout:           'Sobre mí',
    navExperience:      'Experiencia',
    navSkills:          'Habilidades',
    navProjects:        'Trabajo destacado',
    navContent:         'Contenido',
    navContact:         'Contacto',
    heroLabel:          'Estrategia de contenido · EdTech',
    heroTagline:        'Estratega de contenido con fluencia tecnológica. Diseña programas, lidera producción multimedia y traduce lo técnico en aprendizaje.',
    aboutTitle:         'Sobre mí',
    expTitle:           'Experiencia',
    skillsTitle:        'Habilidades',
    skillsMedia:        'Producción Multimedia',
    skillsInstructional:'Diseño Instruccional',
    skillsAI:           'IA Generativa',
    skillsPM:           'Productividad y Gestión',
    skillsWeb:          'Web (literacy técnica)',
    projectsTitle:      'Trabajo Destacado',
    badgePersonal:      'Proyecto personal',
    badgeWork:          'Trabajo profesional',
    contentTitle:       'Contenido',
    videoSectionTitle:  'Video',
    blogSectionTitle:   'Blog y Escritura',
    comingSoonVideo:    'Próximamente',
    comingSoonVideoSub: 'Contenido en producción — reel educativo y piezas de video',
    comingSoonBlog:     'Próximamente',
    comingSoonBlogSub:  'Artículos sobre estrategia de contenido, EdTech y producción multimedia',
    menuFile:           'Archivo',
    appWorkspace:       'Workspace',
    appArchivos:        'Archivos',
    appReproductor:     'Reproductor',
    appNotas:           'Notas',
    appContactos:       'Contactos',
    chAbout:            '# sobre-mí',
    chExp:              '# experiencia',
    chSkills:           '# habilidades',
    chProjects:         '# proyectos',
    msgRole:            'Estratega de Contenido',
    soonVideo:          'Próximamente',
    soonVideoSub:       'Reel educativo y piezas de video en producción.',
    soonNotes:          'Próximamente',
    soonNotesSub:       'Apuntes y reflexiones — observaciones sobre comunicación, aprendizaje y cultura.',
  },
  en: {
    navAbout:           'About',
    navExperience:      'Experience',
    navSkills:          'Skills',
    navProjects:        'Featured Work',
    navContent:         'Content',
    navContact:         'Contact',
    heroLabel:          'Content Strategy · EdTech',
    heroTagline:        'Content strategist with technological fluency. Designs programs, leads multimedia production, and turns technical complexity into learning.',
    aboutTitle:         'About',
    expTitle:           'Experience',
    skillsTitle:        'Skills',
    skillsMedia:        'Multimedia Production',
    skillsInstructional:'Instructional Design',
    skillsAI:           'Generative AI',
    skillsPM:           'Productivity & Management',
    skillsWeb:          'Web (technical literacy)',
    projectsTitle:      'Featured Work',
    badgePersonal:      'Personal project',
    badgeWork:          'Professional work',
    contentTitle:       'Content',
    videoSectionTitle:  'Video',
    blogSectionTitle:   'Blog & Writing',
    comingSoonVideo:    'Coming Soon',
    comingSoonVideoSub: 'Content in production — educational reel and video pieces',
    comingSoonBlog:     'Coming Soon',
    comingSoonBlogSub:  'Articles on content strategy, EdTech, and multimedia production',
    menuFile:           'File',
    appWorkspace:       'Workspace',
    appArchivos:        'Files',
    appReproductor:     'Player',
    appNotas:           'Notes',
    appContactos:       'Contacts',
    chAbout:            '# about',
    chExp:              '# experience',
    chSkills:           '# skills',
    chProjects:         '# projects',
    msgRole:            'Content Strategist',
    soonVideo:          'Coming Soon',
    soonVideoSub:       'Educational reel and video pieces in production.',
    soonNotes:          'Coming Soon',
    soonNotesSub:       'Notes and reflections — observations on communication, learning, and culture.',
  }
};

let currentLang = 'es';

function setLang(lang) {
  currentLang = lang;

  // Update short text via data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  // Toggle long content blocks via data-lang
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.style.display = el.dataset.lang === lang ? '' : 'none';
  });

  // Update toggle button state
  document.getElementById('lang-es').classList.toggle('active', lang === 'es');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');

  // Update html lang attribute
  document.documentElement.lang = lang === 'es' ? 'es' : 'en';
}

function toggleLang() {
  setLang(currentLang === 'es' ? 'en' : 'es');
}

/* ─── Gestor de ventanas ───────────────────────────────── */
let zTop = 10;
function focusWindow(el) { el.style.zIndex = ++zTop; }
function openApp(name) {
  const el = document.getElementById('app-' + name);
  if (!el) return;
  el.classList.add('open');
  centerWindow(el);
  focusWindow(el);
}
function centerWindow(el) {
  if (!window.matchMedia('(min-width: 768px)').matches) return;
  const w = el.offsetWidth, h = el.offsetHeight;
  const stagger = (zTop % 5) * 22 - 44;   // pequeño escalonado para que no se apilen exactas
  const left = Math.max(20, (window.innerWidth - w) / 2 + stagger);
  const top = Math.max(48, (window.innerHeight - h) / 2 + stagger);
  el.style.left = left + 'px';
  el.style.top = top + 'px';
}
function closeWindow(name) {
  document.getElementById('app-' + name)?.classList.remove('open');
}
function initWindows() {
  document.querySelectorAll('.app-icon[data-app]').forEach(btn =>
    btn.addEventListener('click', () => openApp(btn.dataset.app)));
  document.querySelectorAll('.window .close').forEach(btn =>
    btn.addEventListener('click', e => {
      e.stopPropagation();
      closeWindow(btn.closest('.window').id.replace('app-', ''));
    }));
  document.querySelectorAll('.window .max').forEach(btn =>
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.closest('.window').classList.toggle('maximized');
    }));
  document.querySelectorAll('.window .min').forEach(btn =>
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.closest('.window').classList.toggle('minimized');
    }));
  document.querySelectorAll('.window').forEach(w => {
    w.addEventListener('mousedown', () => focusWindow(w));
    makeDraggable(w);
  });
}
function makeDraggable(win) {
  const bar = win.querySelector('.window-bar');
  if (!bar) return;
  let sx, sy, ox, oy, dragging = false;
  const isDesktop = () => window.matchMedia('(min-width: 768px)').matches;
  bar.addEventListener('mousedown', e => {
    if (!isDesktop() || e.target.closest('.lights')) return;
    dragging = true; sx = e.clientX; sy = e.clientY;
    ox = win.offsetLeft; oy = win.offsetTop; bar.style.cursor = 'grabbing';
    e.preventDefault();
  });
  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    win.style.left = (ox + e.clientX - sx) + 'px';
    win.style.top = Math.max(40, oy + e.clientY - sy) + 'px';
  });
  window.addEventListener('mouseup', () => { dragging = false; bar.style.cursor = 'grab'; });
}

/* ─── Gestor de canales ────────────────────────────────── */
function initChannels() {
  document.querySelectorAll('.channel[data-ch]').forEach(btn =>
    btn.addEventListener('click', () => {
      const ws = btn.closest('.window');
      ws.querySelectorAll('.channel').forEach(c => c.classList.remove('active'));
      ws.querySelectorAll('.channel-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      ws.querySelector('#ch-' + btn.dataset.ch).classList.add('active');
    }));
}

/* ─── Init ─────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  initWindows();
  initChannels();
  openApp('workspace');   // Workspace abierta por defecto
  setLang('es');
});
