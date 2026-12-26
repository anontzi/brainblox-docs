# Brainblox dans Minecraft

<p class="sub">Le modèle Lite en monde Minecraft Java : un bloc est un octet. Un petit mod permet de discuter avec l'IA et de retrouver la transaction derrière n'importe quel bloc.</p>

<Fig src="/img/minecraft-tx.webp" caption="/tx sur un bloc affiche son octet, son morceau et la transaction Solana Edgenet d'où il vient." />

::: info Projet de fan
Pas un produit officiel Minecraft. Non approuvé par Mojang ou Microsoft ni associé à eux. Il vous faut votre propre copie de Minecraft: Java Edition.
:::

## Installer

Quittez d'abord le launcher Minecraft (la commande refuse de tourner tant qu'il est ouvert), et ayez Node.js 20 ou plus récent.

<Tabs :labels="['macOS et Linux', 'Windows']">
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

Elle installe Fabric Loader pour Minecraft 1.21.4 avec son propre profil **Brainblox** (vos autres mondes et mods ne sont pas touchés), ajoute Fabric API et le mod de chat, télécharge le monde **Brainblox Lite** et lance l'IA sur votre ordinateur.

Ensuite : launcher → profil **Brainblox** → Play → Singleplayer → **Brainblox Lite**.

## Commandes

| Commande | Ce qu'elle fait |
|---|---|
| `/ask <question>` | pose la question à l'IA qui tourne sur votre ordinateur ; les quatre dernières questions et réponses sont jointes, donc les relances marchent |
| `/tx` | quel octet du modèle est le bloc que vous visez, et un lien vers sa transaction Edgenet |

## Le monde

Les 105 454 432 octets de SmolLM2-135M, découpés en chunks de 320 × 288 octets avec des chemins de pierre entre eux, environ 11 090 × 10 002 blocs. La couleur et la hauteur viennent de chaque octet, comme dans le jeu. Créatif, paisible, toujours de jour.

Guide pas à pas et source : [github.com/anontzi/brainblox-minecraft](https://github.com/anontzi/brainblox-minecraft)
