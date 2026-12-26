# Assistant

<p class="sub">Un chat para orders de swap. Dilo con tus palabras; Brainblox Q404-0.1 lo lee en tu dispositivo, con internet apagado.</p>

## Cómo te lee

Escribe un order como `swap 0.2 SOL to USDC` o `swap 50 USDC to ETH on Base`, o una frase libre como `turn half a sol into usdc`. Q404 también sabe cuándo un mensaje pide ayuda, el order, reiniciar o la lista de tokens. Los comandos escritos también funcionan, y `help` los lista todos: `swap`, `refund`, `recipient`, `amount`, `flip`, `show`, `clear`, `tokens`.

Q404 solo sugiere: su lectura pasa por el mismo parser estricto que un comando escrito, y el asistente muestra "I read that as: …" y pregunta lo que falta (el destinatario y la dirección de reembolso).

## Todo el swap en el chat

<div class="steps">

### Order listo
Cuando el order está completo, el chat muestra **Sign with ML-DSA**.

<Fig src="/img/chat-1-ready.webp" caption="Order listo en el chat." />

### Firmar sin conexión
Firma con tu PIN con internet apagado.

<Fig src="/img/chat-2-signed.webp" caption="Firmado con ML-DSA." />

### Sincronizar y depositar
Enciende internet: el order se sincroniza como memo en Solana Edgenet y recibes una dirección de depósito con un código QR.

<Fig src="/img/chat-3-deposit.webp" caption="Dirección de depósito con un código QR." />

### Desconectarte otra vez
Cuando se ve el depósito, el chat te pide apagar internet mientras 1Click entrega.

<Fig src="/img/chat-4-seen.webp" caption="Depósito visto: puedes desconectarte." />

</div>

El asistente aplica la regla de internet y te lo recuerda hasta que lo haces. Un order firmado antes y no sincronizado se retoma cuando abres el chat.
