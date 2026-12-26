# Contribuir

<p class="sub">Esta documentación es abierta. Cualquiera puede corregir un error, actualizar un dato viejo o mejorar una traducción.</p>

Al final de cada página hay dos botones.

<div class="cards">
  <div class="card"><span class="tag">pull request</span><b>✏️ Editar esta página</b><span class="d">Corrígelo tú mismo. GitHub abre el archivo de la página en su editor y crea por ti una copia de la documentación en tu cuenta. Cambia el texto, pulsa <b>Propose changes</b> y luego <b>Create pull request</b>. Lo revisamos y lo fusionamos, y la web se actualiza sola.</span></div>
  <div class="card"><span class="tag">issue</span><b>🐞 Reportar un problema</b><span class="d">Cuéntanos qué está mal o qué falta. Se abre un formulario con la página y el idioma ya rellenados; escribe lo que viste y lo arreglamos.</span></div>
</div>

Para ambos necesitas una cuenta gratuita de GitHub. No necesitas git ni instalar nada.

## Qué hace bueno un cambio

- **Un tema por cambio.** Corregir una errata y añadir una sección son dos pull requests.
- **Los datos deben coincidir con el código.** Enlaza el archivo, el commit o la transacción que lo demuestra.
- **Sencillo.** Frases cortas, sin exageraciones.

## Traducciones

La documentación está en English, Français, Русский, 中文, Español y Bahasa Melayu. Cada idioma tiene su carpeta: `docs/fr/`, `docs/ru/`, `docs/zh/`, `docs/es/`, `docs/ms/`; el inglés está en la raíz de `docs/`.

Mantén esto en inglés en todos los idiomas, porque así aparece en el juego y en el código:

| Mantener | Ejemplos |
|---|---|
| Términos técnicos | vault, relayer, open relay, swap, wallet, order, outbox, yard, bunker, seed, PIN, XP, leaderboard |
| Nombres | Brainblox, Q404, Lite, Core, ML-DSA-44, Solana, Edgenet, devnet, mainnet |
| Código | comandos, nombres de archivos, nombres de funciones, direcciones de programas, nombres de errores |
| Texto del juego | botones y mensajes que ves en el juego, como **Run in this browser** |

Traduce todo lo demás, incluidos los pies de imagen. Cuando cambia la página en inglés, los otros idiomas se actualizan en el mismo cambio.

¿Quieres un idioma nuevo? Abre una issue y elige **Translation**.

## Cambios más grandes

Para probar la web en tu ordenador:

```sh
git clone https://github.com/anontzi/brainblox-docs
cd brainblox-docs && npm install
npm run docs:dev
```

Luego abre la dirección que muestra. Las páginas son archivos Markdown en `docs/`, las imágenes están en `docs/public/img`.
