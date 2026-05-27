
// =============================================================
//  1. TRANSLATIONS — English & Spanish
//  =============================================================
//  Add keys to BOTH "en" and "es" below, then add
//  data-i18n="yourKey" to any HTML element.
//  =============================================================

const translations = {
  // ----- ENGLISH -----
  en: {
    navHome: "Home",
    navAbout: "About",
    navStack: "Stack",
    navProjects: "Projects",
    navContact: "Contact",

    heroGreeting: "Hi, my name is",
    heroTitle: "I build things for the web.",
    heroDesc: "A junior front-end developer focused on crafting clean, accessible, and performant user experiences.",
    heroCta: "See my work",

    aboutTitle: "About Me",
    aboutText1: "I'm a self-taught developer passionate about building beautiful, functional web experiences. I started with HTML & CSS and expanded into JavaScript, responsive design, and modern tooling.",
    aboutText2: "When I'm not coding, you'll find me exploring design systems, contributing to open-source projects, or experimenting with creative front-end animations.",

    stackTitle: "Stack",
    stackTechsTitle: "Technologies",
    stackTech1: "HTML",
    stackTech2: "CSS",
    stackTech3: "JavaScript",
    stackTech4: "Git",
    stackToolsTitle: "Tools",

    projectsTitle: "Projects",
    projectPlaceholder: "Project",
    project1Title: "Portfolio Site",
    project1Desc: "The very site you're looking at — clean, accessible, and built with a focus on performance and design.",
    projectLive: "Live →",
    projectCode: "Code →",

    contactTitle: "Get In Touch",
    contactIntro: "Whether you have a project in mind or just want to say hi — feel free to drop a message.",
    contactSend: "Send Message"
  },

  // ----- SPANISH -----
  es: {
    navHome: "Inicio",
    navAbout: "Sobre mí",
    navStack: "Stack",
    navProjects: "Proyectos",
    navContact: "Contacto",

    heroGreeting: "Hola, me llamo",
    heroTitle: "Construyo cosas para la web.",
    heroDesc: "Un desarrollador enfocado en crear experiencias de usuario limpias, accesibles y eficientes.",
    heroCta: "Ver mi trabajo",

    aboutTitle: "Sobre Mí",
    aboutText1: "Soy un desarrollador autodidacta apasionado por crear experiencias web hermosas y funcionales. Empecé con HTML y CSS y luego aprendí JavaScript, diseño responsive y herramientas modernas.",
    aboutText2: "Cuando no estoy programando, me encuentras explorando sistemas de diseño, contribuyendo a proyectos de código abierto o experimentando con animaciones creativas.",

    stackTitle: "Stack",
    stackTechsTitle: "Tecnologías",
    stackTech1: "HTML",
    stackTech2: "CSS",
    stackTech3: "JavaScript",
    stackTech4: "Git",
    stackToolsTitle: "Herramientas",

    projectsTitle: "Proyectos",
    projectPlaceholder: "Proyecto",
    project1Title: "Sitio Personal",
    project1Desc: "El mismo sitio que estás viendo — limpio, accesible y construido con enfoque en rendimiento y diseño.",
    projectLive: "Demo →",
    projectCode: "Código →",

    contactTitle: "Contacto",
    contactIntro: "Si tienes un proyecto en mente o solo quieres saludar — no dudes en escribirme.",
    contactSend: "Enviar Mensaje"
  }
};


// =============================================================
//  2. LANGUAGE SWITCHING
//  =============================================================

const langToggle = document.getElementById('langToggle');
const i18nElements = document.querySelectorAll('[data-i18n]');

// Load saved language or default to English
let currentLang = localStorage.getItem('lang') || 'en';

function switchLanguage(lang) {
  // Update toggle button to show the OTHER language option
  langToggle.textContent = lang === 'en' ? 'ES' : 'EN';

  const langData = translations[lang] || translations['en'];

  // Update every element that has data-i18n
  i18nElements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (langData[key]) {
      el.textContent = langData[key];
    }
  });

  // Save preference
  localStorage.setItem('lang', lang);
  currentLang = lang;
}

// Toggle between EN and ES on click
langToggle.addEventListener('click', () => {
  switchLanguage(currentLang === 'en' ? 'es' : 'en');
});

// Apply language on page load
switchLanguage(currentLang);


// =============================================================
//  3. MOBILE HAMBURGER MENU
//  =============================================================

const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('active');
});

// Close nav when a link is clicked (mobile)
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
  });
});


// =============================================================
//  4. SCROLL REVEAL (IntersectionObserver)
//  =============================================================

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// =============================================================
//  5. SCROLL-TO-TOP BUTTON
//  =============================================================

const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});
