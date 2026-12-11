# Miriam Garcia Luna — Traductora jurídica y corporativa

Sitio web profesional multi-página, bilingüe español/francés, con estética editorial.

## Abrir la web

Haz doble clic en **`index.html`**. Es un archivo autocontenido: no necesita servidor,
instalación ni conexión (salvo las fuentes tipográficas de Google Fonts, que tienen
alternativas locales si no hay red).

Rutas principales:

- `index.html#/es` — Inicio
- `index.html#/es/sobre-mi` — Sobre mí
- `index.html#/es/servicios` — Servicios
- `index.html#/es/glosario` — Glosario jurídico
- `index.html#/es/contacto` — Contacto
- `index.html#/fr` — Version française

## Código fuente

El proyecto React está en [`react-app/`](react-app/). Consulta
[`react-app/README.md`](react-app/README.md) para la arquitectura, rutas, scripts y
personalización.

```bash
cd react-app
npm install
npm run dev     # desarrollo
npm run build   # build + copia automática a la raíz
npm run lint
```

## Contenido editable

- Textos español: `react-app/src/i18n/es.js`
- Textos francés: `react-app/src/i18n/fr.js`
- Glosarios: `react-app/src/data/glossaries.js`
- Colores y tipografía: `react-app/src/index.css`
- Datos de contacto: `common.email` y `contact.*` en los archivos de idioma

> La biografía, el correo y las credenciales son datos de ejemplo: sustitúyelos por
> los reales antes de publicar.
