import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Copia el build autocontenido a la raíz del repositorio para poder abrirlo
// con doble clic desde index.html, sin depender de un servidor.
const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "..", "dist", "index.html");
const target = resolve(here, "..", "..", "index.html");
const logoSrc = resolve(here, "..", "dist", "logo.svg");
const logoTarget = resolve(here, "..", "..", "logo.svg");

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
copyFileSync(logoSrc, logoTarget);

console.log(`Build copiado a ${target}`);
console.log(`Logo copiado a ${logoTarget}`);
