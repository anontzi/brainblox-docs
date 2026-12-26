# Seguridad

<p class="sub">Qué protege tu clave y tus fondos, y qué no existe todavía.</p>

## Tu clave

- Tu clave ML-DSA-44 se crea en tu navegador y nunca sale de él. No se guarda nada en un servidor.
- En cada dispositivo solo se guarda cifrada con tu PIN (AES-GCM, PBKDF2-SHA256, 310.000 rondas). Mira [PIN](../key/pin).
- Tus 24 palabras son la única copia de seguridad. No son una frase de wallet de Solana: nunca las pongas en un wallet.

## Swaps

Ni el juego ni el relayer de swap guardan nunca tus monedas. Los orders se firman sin conexión con tu PIN y cada campo se muestra antes de firmar.

## Open relay

- **Sin auditar.** Un order toma como máximo 1 SOL; guarda como máximo 1 SOL en un vault. Mira [Límites y seguridad](../openrelay/limits).
- Solo tu clave ML-DSA puede mover un vault; quien envía un order no puede cambiarlo.

## Redes de prueba

Edgenet y devnet son redes de prueba de Solana y pueden reiniciarse. Q404-0.1 está en mainnet.

## Reportar un problema

Abre una issue sin los detalles y pide una forma privada de enviarlos, o escribe a [@brainbloxsol](https://x.com/brainbloxsol) en X. Cada programa también publica un security.txt.
