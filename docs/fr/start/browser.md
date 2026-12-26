# Jouer dans le navigateur

<p class="sub">Ouvrez le jeu, choisissez l'IA à reconstruire, laissez-la se charger depuis la chaîne, puis coupez internet et jouez.</p>

<div class="steps">

### Ouvrir le jeu
Allez sur [brainblox.world](https://brainblox.world) et appuyez sur **Run in this browser**.

### Choisir un cerveau
Trois cartes, la plus petite d'abord. Chacune est un modèle stocké sur Solana.

<Fig src="/img/three-brains.webp" caption="Le choix : Q404 (le nôtre), Lite et Core." />

- **Brainblox Q404-0.1** : 3,8 Mo, sur Solana mainnet. La page charge `q404.bin` et compare son sha256 au manifest signé sur mainnet par notre clé ML-DSA-44. Son chat prend des orders de swap.
- **Lite** : SmolLM2-135M, 105,5 Mo. Se charge vite et demande peu de mémoire. Le meilleur choix dans un navigateur et sur téléphone.
- **Core** : Qwen3.5-0.8B, 533 Mo. L'IA la plus intelligente, mais elle demande environ 1 Go de mémoire.

### La laisser se reconstruire
Pour Lite et Core, la page lit chaque transaction de la liste du modèle sur Solana Edgenet, vérifie chaque morceau et le sha256 du fichier complet, puis charge l'IA dans l'onglet. Les morceaux sont gardés dans le navigateur à leur arrivée : un onglet fermé reprend là où il s'était arrêté, et la visite suivante charge la copie gardée en quelques secondes.

### Couper internet
Le jeu vous demande de passer hors ligne. **Play offline** ne marche qu'internet coupé ; vous n'en avez besoin à nouveau que pour synchroniser l'XP.

<Fig src="/img/offline-gate.webp" caption="Le modèle et le jeu tournent sur votre ordinateur." small />

### Créer votre clé et jouer
Avant la première partie, vous créez (ou récupérez) votre [clé ML-DSA-44](../key/), puis vous choisissez un personnage.

<Fig src="/img/character-picker.webp" caption="Choisissez votre personnage : Toly, Mert, Alon, Cat ou Dog." />

</div>

::: tip Réinitialisation d'Edgenet
Solana réinitialise Edgenet de temps en temps. Si le premier morceau a disparu, la page le dit tout de suite, montre l'avancement du nouvel upload et propose la [commande du terminal](./terminal). Une copie déjà gardée dans votre navigateur se charge quand même.
:::
