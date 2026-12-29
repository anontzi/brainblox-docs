# Assistant

<p class="sub">Un chat en tu propio dispositivo, con internet apagado. Q404 Spark conversa y lee orders de swap; Q404-0.1 es el respaldo.</p>

## Cómo te lee

Escribe un order como `swap 0.2 SOL to USDC` o `swap 5 USDC to SOL`, o una frase libre como `turn half a sol into usdc`. Q404 también sabe cuándo un mensaje pide ayuda, el order, reiniciar o la lista de tokens. Los comandos escritos también funcionan, y `help` los lista todos: `swap`, `recipient`, `amount`, `flip`, `show`, `review`, `clear`, `tokens`.

Q404 solo sugiere: su lectura pasa por el mismo parser estricto que un comando escrito, y el asistente muestra "I read that as: …" y pregunta lo que falta (por ejemplo el importe o el token).

## Del chat al formulario de swap

Cuando el order está completo, el chat abre el [formulario de swap del Vault](./vault#swap) con el order ya rellenado. Revisa el precio, firma sin conexión con tu PIN y publica el order en el yard, igual que un swap rellenado a mano. El asistente nunca firma por sí solo. Explica por qué no se puede hacer un order, por ejemplo otra cadena o un token que el Vault no tiene.
