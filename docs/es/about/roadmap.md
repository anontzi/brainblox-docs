# Roadmap

<p class="sub">Lo que está activo, lo que se está construyendo y lo que viene. El roadmap completo con cada punto está en <a href="https://brainblox.world/roadmap">brainblox.world/roadmap</a>.</p>

## Activo

- Jugar en el navegador y desde la terminal, con los tres cerebros on-chain
- Entrada post-cuántica con una clave ML-DSA-44 y PIN, misiones firmadas, XP y el leaderboard
- El bunker: swap en el juego, en brainblox.world/bunker y como app propia, con el Assistant
- Brainblox Q404-0.1 en mainnet, npm y Hugging Face
- **BloxVault en Solana mainnet**: guarda SOL, USDC y $BBLX, envía, haz swaps con Jupiter y cierra desde brainblox.world/bunker, con un [open relay](../openrelay/) que cualquiera puede ejecutar
- Teach Q404, el wallet de recompensas y los snapshots
- Brainblox Lite en Minecraft Java
- [Lean checks](../developers/lean) por sí solos
- **Core en devnet**: las 380.370 piezas están subidas, cada una aceptada solo después de que nuestro programa verificó su firma on-chain.

## En construcción

- **Open relay en el juego**: una terminal Vault en el bunker del juego, para el mismo vault que ya está activo en la página del bunker. [Cómo funciona](../openrelay/)
- **BloxVault v2**: cada orden necesita dos firmas, la de tu wallet de Solana y la de tu clave ML-DSA-44. Está activo en mainnet y es definitivo (la upgrade authority está revocada), sus reglas están modeladas en Lean y el [bounty](https://brainblox.world/bounty) de 10 SOL está abierto. Lo siguiente: USDC y swaps, y exploramos Helius (Rings) para depósitos y retiros privados. El vault actual sigue activo y sin cambios. [GitHub](https://github.com/anontzi/bloxvault-bounty)
- **Card hunt**, un evento limitado, próximamente y en pruebas internas: cartas coleccionables reales y graduadas, incluidas cartas Pokémon, en forma de NFT en Solana y escondidas en el juego. Reúne las letras B R A I N B L O X de una carta para ganarla. Necesitas tener 1,5 millones de $BBLX. No se conecta ninguna wallet: pegas tu dirección y la carta se envía allí. Las reglas completas saldrán antes de empezar. Sin afiliación con Pokémon ni respaldo suyo.
- **Depósitos y retiros privados** con Privacy Cash: cada vault tiene una wallet nueva, y el dinero entra y sale por el pool, nunca directo desde o hacia tu wallet principal. El diseño y un primer módulo están listos; sigue una prueba con SOL reales. Sin auditar.
- **Terminal CHECK** en el bunker. [Adelanto](../developers/check-terminal)

## Planeado

- Pago de recompensas, cuando se anuncien las reglas finales
- Añadir liquidez (LP) desde el chat, con una versión más nueva del vault
- Otras cadenas (aún en estudio): las monedas de otras cadenas entran a tu vault y salen mediante swaps. Más adelante queremos estudiar cómo mover cosas en otras cadenas con órdenes que firmas en Solana. Las órdenes se siguen comprobando en Solana con tu clave ML-DSA-44, pero todo lo que se tenga en otra cadena también depende del enlace entre las cadenas

Lo planeado son planes, no promesas. Cada cambio queda en el [changelog](./changelog).
