# Frog-Percents 🐸
Ventanas de kill de Greninja (Dtilt → Up Smash) en SSBU. Datos de Apolotion. Proyecto abierto y sin fines de lucro para la comunidad.

## Estructura
- `public/`: el sitio estático (HTML, CSS, JS e iconos). Lo sirve Cloudflare Workers como *static assets*.
- `public/data.js`: escenarios (`DATA`), iconos (`ICONS`) y colores. Para añadir un escenario, agrega otra clave en `DATA` con filas `[personaje, sin rage, 100%, 150%, escape]`.
- `public/assets/cards/`: fichas por oponente (`<personaje>.webp`), se muestran bajo el resultado.
- `public/i18n.js`: textos del sitio en español e inglés (selector ES / EN en el encabezado). Para otro idioma, agrega una clave en `I18N` y su botón en `index.html`. En `BNB` y `NEUTRAL` puedes escribir los textos como `{ es: "...", en: "..." }`.
- `wrangler.jsonc`: configuración del Worker.

## Desplegar en Cloudflare
```
npm install
npx wrangler login
npm run deploy
```
Probar en local: `npm run dev` (http://localhost:8787).

Con Git: en el dashboard de Cloudflare → Workers & Pages → Create → Import a repository, y usa `npx wrangler deploy` como comando de deploy. El nombre del Worker (`name` en `wrangler.jsonc`) debe coincidir con el del proyecto.

## Créditos
Los datos de Dtilt → Up Smash, las tarjetas de matchup, la información de crossup y la de ledge hang pertenecen a **Apolotion**.
