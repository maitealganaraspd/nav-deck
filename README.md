COACH · NAVIGATION REDESIGN (header)
====================================

Online:  [https://nav-deck.vercel.app](https://nav-deck-three.vercel.app/)

Qué hay acá
- index.html   Visor con el panel flotante: Device (Desktop / Mobile), Option (Current, V1, V2, V3),
               Header (Transparent / Solid) y Background (Dark / Mid / Light).
               Atajos: D / M dispositivo · 0-3 opción · flechas para pasar de opción · T / S header · H fondo.
- header.html  El prototipo del header en sí (lo carga el visor). Las variantes, menús por marca
               (Coach / Coach Outlet) y medidas están en este archivo.
- slides.html  Presentación de la exploración.
- brand.js     Logos (COACH, Coach Outlet, Coachtopia) y utilidades compartidas.
- img/         Imágenes del home, PLP y PDP.

Fuente de diseño: Figma, página R2 → sección Options.
Nota: los últimos cambios hechos solo en Figma (PDP nueva, card Tabby en la PLP, fila
"Black text with transparent background" con fondo claro) todavía no están en este código.

Verlo en tu compu
  Abrir una terminal en esta carpeta y correr:
    python3 -m http.server 4321
  Después ir a http://localhost:4321
  (Abrir el .html con doble clic no alcanza: el visor carga header.html y necesita un servidor.)

Publicarlo en tu propia cuenta de Vercel
  1. Crear cuenta gratuita en vercel.com.
  2. En esta carpeta:  npx vercel deploy --prod
     (la primera vez pide login y nombre del proyecto; es HTML estático, no hay build).
  O sin terminal: arrastrar la carpeta en https://vercel.com/new (Vercel Drop).
# nav-deck
