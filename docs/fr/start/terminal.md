# Jouer depuis le terminal

<p class="sub">Une commande lance le jeu avec Q404 Spark sur votre ordinateur, sous macOS ou Linux.</p>

<div class="steps">

### Lancer la commande

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

Il faut Node.js 20 ou plus récent. Le jeu est placé dans `~/brainblox` et s'ouvre sur `http://localhost:8000`.

### Couper internet
Avant de commencer, il vous demande de passer hors ligne, comme dans le navigateur.

### Utiliser la même clé
La version terminal a son propre stockage, elle démarre donc sans clé. Appuyez sur **I have 24 words** et tapez les mots de la clé que vous utilisez déjà. Voir [La même clé partout](../key/same-key).

</div>

## Ou lancer un modèle ouvert

Core et Lite tournent avec llama.cpp (sur Mac le script l'installe avec Homebrew). Le modèle n'est téléchargé qu'une fois.

```sh
curl -fsSL https://brainblox.world/play-llm.sh | bash            # Core: Qwen3.5-0.8B, 533 MB
curl -fsSL https://brainblox.world/play-llm.sh | bash -s lite    # Lite: SmolLM2-135M, 105 MB
```
