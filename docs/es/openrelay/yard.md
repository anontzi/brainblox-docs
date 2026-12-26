# Yard y página de open relay

<p class="sub">Publica tu order firmado en un yard público en Solana Edgenet. Cualquiera puede ejecutarlo desde la página de open relay con su propio wallet y ganar su fee. ¿Nadie lo ejecuta en 120 segundos? Lo hace el relayer oficial.</p>

## El yard

Un order firmado se publica como memo en Solana Edgenet: `brainblox openrelay devnet | ` (o `mainnet`) seguido del base64 del order y su firma. Es una transacción ML-DSA nativa (SIMD-0759) firmada y pagada con **tu propia clave ML-DSA**: sin wallet Ed25519, sin servidor nuestro. Cada publicación incluye la cuenta del yard `sha256("brainblox open relay yard v1")`, así que una sola consulta encuentra todos los orders.

Una publicación ocupa unos 7,4 KB, por debajo del límite de 8.192 bytes de Edgenet, y usa unos 1,2 millones de compute units, porque el programa memo revisa cada byte.

::: info Por qué Edgenet
Hoy solo Edgenet acepta transacciones firmadas y pagadas por una clave ML-DSA. Tu order se sigue firmando sin conexión, y los fondos se mueven donde vive tu vault: en mainnet (devnet si lo elegiste para probar con SOL de prueba). Cuando ML-DSA nativo llegue a mainnet (previsto para febrero de 2027), el yard también podrá ir allí.
:::

## La página

La página de open relay lista los orders del yard y los ejecuta con cualquier wallet Wallet Standard que firme transacciones v1 Backpack y Jupiter Wallet firman transacciones v1, así que con cualquiera de los dos instalado la página muestra enseguida **Connect Backpack** o **Connect Jupiter Wallet**. Phantom y MetaMask por ahora solo firman legacy y v0, y un order de vault necesita v1 (unos 2,7 KB, más que los 1.232 bytes de v0), así que la página los muestra en gris como «can't sign v1 yet». Sin un wallet v1, los orders se ejecutan igual: el relayer oficial ejecuta cualquier order que nadie tome en 120 segundos, y cualquiera puede correr su propio relayer desde el repo.

<Fig src="/img/openrelay-page.webp" caption="La página de open relay: los orders más grandes primero, un aviso en cualquier vault con más de 1 SOL." />

- Los orders aún no ejecutados van primero, **los más grandes primero**. Los ejecutados siguen listados bajo **Executed**; los caducados van al final.
- Estados: **Ready**, **Waiting for an earlier order**, **Executed**, **Expired**.
- **Execute** simula primero el order, así que un order que fallaría no le pide nada a tu wallet. Luego tu wallet firma, pagas el fee de Solana y el programa te paga el fee del order.
- Si dos personas ejecutan el mismo order, la primera en llegar se lleva el fee; la otra es rechazada, normalmente por la comprobación previa al envío.

<Fig src="/img/openrelay-executed.webp" caption="Probado en devnet: un order del yard real de Edgenet, ejecutado desde la página y marcado como Executed." />

## ¿Relayer oficial u open relay?

| | Relayer oficial | Open relay |
|---|---|---|
| Quién lo envía | nuestro relayer, automáticamente | cualquiera, a mano |
| Velocidad | segundos | cuando alguien lo ejecute |
| Cómo viaja el order | directo al relayer | un yard público en Edgenet |
| Si nuestro servidor cae | no funciona | sigue funcionando |
| Puede retener tu order | sí, no enviándolo | no, cualquiera puede enviarlo |

El mismo order puede ir por los dos caminos; el primero en llegar se ejecuta y el otro es rechazado.

::: warning Público antes de ejecutarse
Los orders del yard son públicos antes de ejecutarse. Eso es lo que permite que cualquiera los ejecute; no es privado. Edgenet puede reiniciarse: los orders que aún esperen deberán publicarse de nuevo, y de todas formas cada order caduca.
:::
