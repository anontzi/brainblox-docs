# Roadmap

<p class="sub">Lo que está activo, lo que se está construyendo y lo que viene. El roadmap completo con cada punto está en <a href="https://brainblox.world/roadmap">brainblox.world/roadmap</a>.</p>

## Activo

- **Q404 Spark en Solana mainnet**: nuestro modelo de chat de 20 MB, 28.928 piezas; cada bloque del juego enlaza a su transacción.
- **Card hunt**, un evento limitado, activo hasta el 2 de enero de 2027, 13:26 UTC: 20 cartas coleccionables reales y graduadas, incluidas cartas Pokémon, en forma de NFT en Solana y escondidas en el juego. Reúne las letras B R A I N B L O X de una carta para ganarla. Necesitas tener 1,5 millones de $BBLX. No se conecta ninguna wallet: pegas tu dirección y la carta se envía allí. [Jugar](https://brainblox.world/play.html). Sin afiliación con Pokémon ni respaldo suyo.
- Jugar en el navegador y desde la terminal, con los tres cerebros on-chain
- Entrada post-cuántica con una clave ML-DSA-44 y PIN, misiones firmadas, XP y el leaderboard
- El bunker: swap en el juego, en brainblox.world/bunker y como app propia, con el Assistant
- Brainblox Q404-0.1 en mainnet, npm y Hugging Face
- **BloxVault en Solana mainnet**: guarda SOL, USDC y $BBLX, envía, haz swaps con Jupiter y cierra desde brainblox.world/bunker, con un [open relay](../openrelay/) que cualquiera puede ejecutar
- **BloxVault v2**: cada orden necesita dos firmas, la de tu wallet de Solana y la de tu clave ML-DSA-44. Activo en mainnet y definitivo, con el [bounty](https://brainblox.world/bounty) de 10 SOL abierto. Envía SOL y cierra. [GitHub](https://github.com/anontzi/bloxvault-bounty) Un segundo vault de bounty para TAO funciona con el mismo programa.
- Teach Q404, el wallet de recompensas y los snapshots
- Brainblox Lite en Minecraft Java
- [Lean checks](../developers/lean) por sí solos
- **Core en devnet**: las 380.370 piezas están subidas, cada una aceptada solo después de que nuestro programa verificó su firma on-chain.

## En construcción

- **Open relay en el juego**: una terminal Vault en el bunker del juego, para el mismo vault que ya está activo en la página del bunker. [Cómo funciona](../openrelay/)
- **BloxVault v3**: la misma puerta de dos firmas, abierta a DeFi. Empieza ahora con perps en Percolator y depósitos y retiros privados. v2 no cambia. Código de perps en desarrollo: [brainblox-perps](https://github.com/anontzi/brainblox-perps), probado en local, sin desplegar.
- **Depósitos y retiros privados** con Privacy Cash: cada vault tiene una wallet nueva, y el dinero entra y sale por el pool, nunca directo desde o hacia tu wallet principal. El diseño y un primer módulo están listos; sigue una prueba con SOL reales. Sin auditar. Llegará a BloxVault v3.
- **Terminal CHECK** en el bunker. [Adelanto](../developers/check-terminal)

## Planeado

- Pago de recompensas, cuando se anuncien las reglas finales
- Después en v3: LP farming, préstamos, swaps, USDC y más. También exploramos la privacidad con Helius (Rings)
- Otras cadenas (aún en estudio): las monedas de otras cadenas entran a tu vault y salen mediante swaps. Más adelante queremos estudiar cómo mover cosas en otras cadenas con órdenes que firmas en Solana. Las órdenes se siguen comprobando en Solana con tu clave ML-DSA-44, pero todo lo que se tenga en otra cadena también depende del enlace entre las cadenas

Lo planeado son planes, no promesas. Cada cambio queda en el [changelog](./changelog).
