# Cómo funciona open relay

<p class="sub">Un vault que solo tu clave ML-DSA puede mover, y orders que cualquiera puede enviar. Ningún servidor en el que tengas que confiar. En vivo en Solana mainnet: abre <a href="https://brainblox.world/bunker">brainblox.world/bunker</a> y pulsa Vault (<a href="/es/bunker/vault">guía paso a paso</a>). Elige Devnet en el menú Network para probarlo con SOL de prueba.</p>

<span class="pill live">En vivo en mainnet</span> <span class="pill devnet">Devnet para pruebas</span>

<Fig src="/img/openrelay-flow.webp" caption="Todo el flujo: crea un vault una vez, firma cada order sin conexión, envíalo como quieras, y el programa lo verifica todo." />

## En resumen

- **Tu vault responde a una sola clave**: tu clave ML-DSA-44, fijada al crear el vault. Nadie más puede mover tus fondos: ni nosotros, ni un relayer, ni quien envía tu transacción.
- **Firmas los orders sin conexión.** Un order dice cuánto enviar, a dónde, el fee para quien lo envía, su número de order y cuándo caduca.
- **Cualquiera puede enviarlo.** Nuestro relayer para que llegue rápido, o el yard de open relay, donde cualquiera puede ejecutarlo con su wallet y ganar su fee.
- **El programa lo verifica todo** antes de mover un solo SOL, y rechaza un order modificado, ya usado, caducado o hecho para otro vault, programa o red.

## Por qué

Un order firmado aún necesita a alguien que lo ponga on-chain y pague el fee de transacción Ed25519 de Solana. La mayoría de sistemas lo resuelven con un único servidor de empresa. Con open relay:

- ningún servidor en el que confiar: si el nuestro cae, cualquiera puede seguir enviando tu order
- nadie puede bloquear tu order, porque cualquiera puede ejecutarlo
- los relayers no pueden hacer trampa: un byte cambiado rompe la firma
- quienes ejecutan ganan un pequeño fee por hacerlo

Las firmas ML-DSA nativas de Solana (SIMD-0759) están activas en Edgenet y se esperan en mainnet en febrero de 2027. Hasta entonces, así es como una clave ML-DSA mueve fondos en devnet y mainnet.

## Estado

| | |
|---|---|
| Programa en devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet), IDL y security.txt publicados |
| SDK, relayer, yard, página de open relay | Hechos, probados de principio a fin en devnet y Edgenet |
| Tests | 23, cada trampa rechazada |
| UI en la página del bunker | En vivo en mainnet y devnet ([guía](/es/bunker/vault)); en el juego después |
| Mainnet | En marcha, programa verificado [`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743): cada orden quema 69 $BBLX y paga a su ejecutor 0,001 SOL más el 0,1 % |
| Auditoría | Sin auditar: un order toma como máximo 1 SOL o 100 USDC |

Código: [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
