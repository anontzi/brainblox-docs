# Brainblox in Minecraft

<p class="sub">The Lite model as a Minecraft Java world: one block is one byte. A small mod lets you chat with the AI and look up the transaction behind any block.</p>

<Fig src="/img/minecraft-tx.webp" caption="/tx on a block shows its byte, its piece and the Solana Edgenet transaction it came from." />

::: info Fan project
Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft. You need your own copy of Minecraft: Java Edition.
:::

## Install

Quit the Minecraft launcher first (the command refuses to run while it is open), and have Node.js 20 or newer.

<Tabs :labels="['macOS and Linux', 'Windows']">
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

It installs Fabric Loader for Minecraft 1.21.4 with its own **Brainblox** profile (your other worlds and mods are not touched), adds Fabric API and the chat mod, downloads the **Brainblox Lite** world, and starts the AI on your computer.

Then: launcher → **Brainblox** profile → Play → Singleplayer → **Brainblox Lite**.

## Commands

| Command | What it does |
|---|---|
| `/ask <question>` | asks the AI running on your computer; the last four questions and answers go along, so follow-ups work |
| `/tx` | which byte of the model the block you look at is, and a link to its Edgenet transaction |

## The world

The 105,454,432 bytes of SmolLM2-135M, cut into chunks of 320 × 288 bytes with stone paths between them, about 11,090 × 10,002 blocks. Colour and height come from each byte, as in the game. Creative, peaceful, always day.

Step-by-step player guide and source: [github.com/anontzi/brainblox-minecraft](https://github.com/anontzi/brainblox-minecraft)
