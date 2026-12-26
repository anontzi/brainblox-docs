# Brainblox en Minecraft

<p class="sub">El modelo Lite como mundo de Minecraft Java: un bloque es un byte. Un pequeño mod te deja chatear con la IA y buscar la transacción detrás de cualquier bloque.</p>

<Fig src="/img/minecraft-tx.webp" caption="/tx en un bloque muestra su byte, su pieza y la transacción de Solana Edgenet de la que viene." />

::: info Proyecto de fans
No es un producto oficial de Minecraft. No está aprobado por Mojang ni Microsoft ni asociado a ellos. Necesitas tu propia copia de Minecraft: Java Edition.
:::

## Instalar

Primero cierra el launcher de Minecraft (el comando se niega a ejecutarse mientras esté abierto) y ten Node.js 20 o superior.

<Tabs :labels="['macOS y Linux', 'Windows']">
<Tab>

```sh
curl -fsSL https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.sh | bash
```

</Tab>
<Tab>

```powershell
irm https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.ps1 | iex
```

</Tab>
</Tabs>

Instala Fabric Loader para Minecraft 1.21.4 con su propio perfil **Brainblox** (tus otros mundos y mods no se tocan), añade Fabric API y el mod de chat, descarga el mundo **Brainblox Lite** e inicia la IA en tu ordenador.

Luego: launcher → perfil **Brainblox** → Play → Singleplayer → **Brainblox Lite**.

## Comandos

| Comando | Qué hace |
|---|---|
| `/ask <question>` | pregunta a la IA que corre en tu ordenador; las últimas cuatro preguntas y respuestas van incluidas, así que las preguntas de seguimiento funcionan |
| `/tx` | qué byte del modelo es el bloque al que miras, y un enlace a su transacción de Edgenet |

## El mundo

Los 105.454.432 bytes de SmolLM2-135M, cortados en chunks de 320 × 288 bytes con caminos de piedra entre ellos, unos 11.090 × 10.002 bloques. El color y la altura salen de cada byte, como en el juego. Creativo, pacífico, siempre de día.

Guía paso a paso y código: [github.com/anontzi/brainblox-minecraft](https://github.com/anontzi/brainblox-minecraft)
