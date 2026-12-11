# Miriam Garcia Luna — Portfolio profesional de traducción

Aplicación multi-página construida con **React 19 + Vite + React Router 7**, con arquitectura modular, diseño editorial y soporte completo **español / francés**.

## Stack

- React 19
- Vite 8
- React Router 7 (`HashRouter`)
- CSS moderno con variables de diseño y enfoque responsive
- Oxlint para control de calidad

## Estructura

```text
src/
├── components/          # Piezas reutilizables de interfaz
│   ├── CTASection.jsx
│   ├── Footer.jsx
│   ├── LanguageSwitcher.jsx
│   ├── Layout.jsx
│   ├── PageHero.jsx
│   ├── ScrollToTop.jsx
│   └── SectionHeader.jsx
├── config/
│   └── routes.js        # Slugs localizados y utilidades de navegación
├── context/
│   ├── language-context.js
│   ├── LanguageProvider.jsx
│   └── useLanguage.js
├── data/
│   └── glossaries.js    # Glosarios FR-ES y EN-ES con notas bilingües
├── hooks/
│   └── usePageMeta.js   # Título y meta description por página/idioma
├── i18n/
│   ├── es.js
│   └── fr.js
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Glossary.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
├── App.jsx              # Enrutado y layout de idioma
├── index.css            # Sistema visual completo
└── main.jsx
```

## Rutas

| Página | Español | Francés |
| --- | --- | --- |
| Inicio | `#/es` | `#/fr` |
| Sobre mí | `#/es/sobre-mi` | `#/fr/a-propos` |
| Servicios | `#/es/servicios` | `#/fr/services` |
| Glosario | `#/es/glosario` | `#/fr/glossaire` |
| Contacto | `#/es/contacto` | `#/fr/contact` |

La raíz `#/` redirige al idioma guardado en `localStorage` o, si no existe, al idioma del navegador.

## Multi-idioma

- El idioma vive en la URL (`/es`, `/fr`), por lo que cada página es compartible.
- Los slugs también están localizados (`/sobre-mi` frente a `/a-propos`).
- `LanguageProvider` expone `lang`, el diccionario `t` y la función `path(page)`.
- El selector de idioma conserva la página actual al cambiar de idioma.
- El glosario traduce también las notas terminológicas.
- `usePageMeta` actualiza título y descripción para SEO básico.

## Scripts

```bash
npm install       # Instalar dependencias
npm run dev       # Servidor de desarrollo
npm run build     # Build de producción en dist/
npm run preview   # Vista previa del build
npm run lint      # Análisis estático con Oxlint
```

## Despliegue

El build genera rutas relativas (`base: "./"`), por lo que puede abrirse directamente desde `dist/index.html` o publicarse en cualquier hosting estático (GitHub Pages, Netlify, Vercel, servidor propio).

Se usa `HashRouter` para que las rutas funcionen sin configuración de rewrites en el servidor. Si se despliega con un servidor Node/Express configurado para SPA, puede cambiarse por `BrowserRouter`.

## Personalización

- **Textos y traducciones:** `src/i18n/es.js` y `src/i18n/fr.js`.
- **Glosarios:** `src/data/glossaries.js`.
- **Rutas y slugs:** `src/config/routes.js`.
- **Colores y tipografía:** variables CSS al inicio de `src/index.css`.
- **Datos de contacto:** `src/i18n/*.js` (`common.email`, `contact.*`).

> El contenido biográfico, el correo y los datos de contacto son ejemplos editables.
