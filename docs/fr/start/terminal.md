# Jouer depuis le terminal

<p class="sub">Une commande lance le jeu et le modèle complet sur votre propre ordinateur, sous macOS ou Linux.</p>

<div class="steps">

### Lancer la commande

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

Il faut Node.js 20 ou plus récent. Sur Mac, elle installe llama.cpp avec Homebrew.

### Attendre le téléchargement
Elle met le jeu dans `~/brainblox`, télécharge le modèle une seule fois (533 Mo, Core) et ouvre `http://localhost:8000`.

### Couper internet
Avant le début de la partie, elle vous demande de passer hors ligne, comme dans le navigateur.

### Utiliser la même clé
La version terminal a son propre stockage, elle démarre donc sans clé. Appuyez sur **I have 24 words** et tapez les mots de la clé que vous utilisez déjà. Voir [La même clé partout](../key/same-key).

</div>

::: info Bientôt
Choisir Q404, Lite ou Core depuis la commande, ainsi que le terminal CHECK, ne sont pas encore en ligne. Ils figurent dans la [roadmap](../about/roadmap).
:::
