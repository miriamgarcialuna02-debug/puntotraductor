const translations = {
  es: {
    skip: "Saltar al contenido",
    nav: { about: "Sobre mí", services: "Servicios", glossary: "Glosario jurídico", contact: "Contacto" },
    hero: {
      eyebrow: "Traductora freelance",
      title: "Traducciones precisas con rigor jurídico y cultural",
      lead: "Ayudo a profesionales, despachos y empresas a comunicar con claridad entre español, francés e inglés.",
      cta: "Solicitar presupuesto",
      cta2: "Ver servicios"
    },
    about: {
      title: "Sobre mí",
      p1: "Soy traductora freelance especializada en traducción jurídica y corporativa. Mi trabajo combina precisión terminológica, confidencialidad y un profundo respeto por los matices culturales de cada idioma.",
      p2: "Cuento con experiencia en contratos, documentación legal, contenidos institucionales y comunicación empresarial. Trabajo con los pares lingüísticos español–francés y español–inglés, adaptando cada texto a su finalidad y a su público.",
      h1t: "Especialización jurídica", h1d: "Terminología precisa y coherente en documentos legales.",
      h2t: "Confidencialidad", h2d: "Tratamiento cuidadoso de información sensible.",
      h3t: "Entrega puntual", h3d: "Plazos claros y comunicación transparente en cada encargo."
    },
    services: {
      title: "Servicios que ofrezco",
      intro: "Soluciones lingüísticas adaptadas a necesidades jurídicas, profesionales y empresariales.",
      s1t: "Traducción jurídica", s1d: "Contratos, poderes, sentencias, certificados y documentación legal con rigor terminológico.",
      s2t: "Traducción general y corporativa", s2d: "Sitios web, presentaciones, informes y comunicación interna o externa para empresas.",
      s3t: "Revisión y edición", s3d: "Corrección lingüística, estilística y terminológica de textos ya traducidos o redactados.",
      s4t: "Localización", s4d: "Adaptación cultural y lingüística de contenidos para mercados francófonos e hispanohablantes."
    },
    glossary: {
      title: "Glosario jurídico",
      intro: "Una selección de términos jurídicos frecuentes en mis pares de trabajo. Usa el buscador para filtrar.",
      tabFr: "Francés / Español",
      tabEn: "Inglés / Español",
      searchLabel: "Buscar término",
      searchPlaceholder: "Buscar término...",
      thFr: "Francés",
      thEn: "Inglés",
      thEs: "Español",
      thNote: "Nota",
      empty: "No se encontraron términos."
    },
    contact: {
      title: "Contacto",
      intro: "¿Tienes un proyecto o necesitas un presupuesto? Escríbeme y te responderé lo antes posible.",
      emailLabel: "Correo:",
      langLabel: "Idiomas de trabajo:",
      langs: "Español, francés, inglés",
      locLabel: "Modalidad:",
      loc: "Remoto · Clientes internacionales",
      note: "* Sustituye estos datos de ejemplo por tu información real."
    },
    footer: { rights: "Todos los derechos reservados.", top: "Volver arriba" }
  },
  fr: {
    skip: "Aller au contenu",
    nav: { about: "À propos", services: "Services", glossary: "Glossaire juridique", contact: "Contact" },
    hero: {
      eyebrow: "Traductrice freelance",
      title: "Des traductions précises, avec rigueur juridique et culturelle",
      lead: "J'aide les professionnels, cabinets et entreprises à communiquer clairement entre l'espagnol, le français et l'anglais.",
      cta: "Demander un devis",
      cta2: "Voir les services"
    },
    about: {
      title: "À propos",
      p1: "Je suis traductrice freelance spécialisée en traduction juridique et corporate. Mon travail allie précision terminologique, confidentialité et respect des nuances culturelles de chaque langue.",
      p2: "J'ai de l'expérience dans les contrats, la documentation juridique, les contenus institutionnels et la communication d'entreprise. Je travaille avec les combinaisons linguistiques espagnol–français et espagnol–anglais, en adaptant chaque texte à son objectif et à son public.",
      h1t: "Spécialisation juridique", h1d: "Terminologie précise et cohérente dans les documents juridiques.",
      h2t: "Confidentialité", h2d: "Traitement rigoureux des informations sensibles.",
      h3t: "Respect des délais", h3d: "Délais clairs et communication transparente pour chaque projet."
    },
    services: {
      title: "Services proposés",
      intro: "Des solutions linguistiques adaptées aux besoins juridiques, professionnels et d'entreprise.",
      s1t: "Traduction juridique", s1d: "Contrats, procurations, jugements, certificats et documentation juridique avec rigueur terminologique.",
      s2t: "Traduction générale et corporate", s2d: "Sites web, présentations, rapports et communication interne ou externe pour les entreprises.",
      s3t: "Révision et édition", s3d: "Correction linguistique, stylistique et terminologique de textes déjà traduits ou rédigés.",
      s4t: "Localisation", s4d: "Adaptation culturelle et linguistique de contenus pour les marchés francophones et hispanophones."
    },
    glossary: {
      title: "Glossaire juridique",
      intro: "Une sélection de termes juridiques fréquents dans mes combinaisons linguistiques. Utilisez la recherche pour filtrer.",
      tabFr: "Français / Espagnol",
      tabEn: "Anglais / Espagnol",
      searchLabel: "Rechercher un terme",
      searchPlaceholder: "Rechercher un terme...",
      thFr: "Français",
      thEn: "Anglais",
      thEs: "Espagnol",
      thNote: "Note",
      empty: "Aucun terme trouvé."
    },
    contact: {
      title: "Contact",
      intro: "Vous avez un projet ou besoin d'un devis ? Écrivez-moi et je vous répondrai dès que possible.",
      emailLabel: "E-mail :",
      langLabel: "Langues de travail :",
      langs: "Espagnol, français, anglais",
      locLabel: "Modalité :",
      loc: "À distance · Clients internationaux",
      note: "* Remplacez ces exemples par vos informations réelles."
    },
    footer: { rights: "Tous droits réservés.", top: "Retour en haut" }
  }
};

const glossaries = {
  fr: [
    { source: "Acte authentique", target: "Documento público / Acta auténtica", note: "Documento redactado por un funcionario público competente." },
    { source: "Avenant", target: "Adenda / Anexo modificativo", note: "Modificación posterior de un contrato." },
    { source: "Ayant droit", target: "Derechohabiente / Causahabiente", note: "Persona que posee un derecho derivado de otra." },
    { source: "Clause de non-concurrence", target: "Cláusula de no competencia", note: "Limita actividades competidoras tras o durante el contrato." },
    { source: "Contrat de travail", target: "Contrato de trabajo", note: "Relación laboral entre empleador y empleado." },
    { source: "Force majeure", target: "Fuerza mayor", note: "Evento imprevisible e inevitable que impide el cumplimiento." },
    { source: "Jurisprudence", target: "Jurisprudencia", note: "Conjunto de decisiones judiciales que sirven de referencia." },
    { source: "Mise en demeure", target: "Requerimiento formal", note: "Intimación para cumplir una obligación." },
    { source: "Partie contractante", target: "Parte contratante", note: "Persona o entidad que suscribe un contrato." },
    { source: "Préjudice", target: "Perjuicio / Daño", note: "Daño sufrido que puede dar lugar a indemnización." },
    { source: "Résiliation", target: "Resolución / Terminación", note: "Puesta fin a un contrato." },
    { source: "Tribunal de grande instance", target: "Tribunal de gran instancia", note: "Denominación histórica en Francia; hoy integrada en el tribunal judiciaire." }
  ],
  en: [
    { source: "Affidavit", target: "Declaración jurada", note: "Declaración escrita realizada bajo juramento." },
    { source: "Breach of contract", target: "Incumplimiento contractual", note: "Violación de una obligación prevista en el contrato." },
    { source: "Case law", target: "Jurisprudencia", note: "Derecho basado en decisiones judiciales previas." },
    { source: "Confidentiality agreement", target: "Acuerdo de confidencialidad", note: "Compromiso de no divulgar información protegida." },
    { source: "Enforceable", target: "Ejecutable / Exigible", note: "Que puede hacerse cumplir legalmente." },
    { source: "Liability", target: "Responsabilidad (civil/contractual)", note: "Obligación legal por daños o incumplimientos." },
    { source: "Non-disclosure agreement (NDA)", target: "Acuerdo de confidencialidad (NDA)", note: "Contrato para proteger información sensible." },
    { source: "Power of attorney", target: "Poder notarial / Apoderamiento", note: "Autorización para actuar en nombre de otra persona." },
    { source: "Settlement", target: "Acuerdo transaccional", note: "Resolución pactada de una disputa." },
    { source: "Terms and conditions", target: "Términos y condiciones", note: "Condiciones que rigen un servicio o contrato." },
    { source: "Warranty", target: "Garantía", note: "Aseguramiento sobre una condición o calidad." },
    { source: "Whereas clause", target: "Considerando / Expositivo", note: "Preámbulo que expone antecedentes y contexto." }
  ]
};

let currentLang = "es";
let currentGlossary = "fr";

function getNested(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = getNested(translations[lang], el.dataset.i18n);
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const value = getNested(translations[lang], el.dataset.i18nPlaceholder);
    if (value) el.placeholder = value;
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  renderGlossary();
}

function renderGlossary() {
  const body = document.getElementById("glossary-body");
  const empty = document.getElementById("glossary-empty");
  const thSource = document.getElementById("th-source");
  const query = document.getElementById("glossary-search").value.trim().toLowerCase();
  const data = glossaries[currentGlossary] || [];
  const t = translations[currentLang].glossary;

  thSource.textContent = currentGlossary === "fr" ? t.thFr : t.thEn;

  const filtered = data.filter((item) => {
    const hay = `${item.source} ${item.target} ${item.note}`.toLowerCase();
    return hay.includes(query);
  });

  body.innerHTML = filtered.map((item) => `
    <tr>
      <td>${item.source}</td>
      <td>${item.target}</td>
      <td>${item.note}</td>
    </tr>
  `).join("");

  empty.hidden = filtered.length !== 0;
}

function setGlossary(type) {
  currentGlossary = type;
  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.glossary === type;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderGlossary();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => setGlossary(tab.dataset.glossary));
  });

  document.getElementById("glossary-search").addEventListener("input", renderGlossary);

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  applyLanguage("es");
  setGlossary("fr");
});
