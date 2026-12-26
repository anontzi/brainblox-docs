# Terminal CHECK

<p class="sub">Les mêmes vérifications Lean et Rust depuis un terminal dans le bunker, avec l'IA qui explique le résultat.</p>

<span class="pill soon">Bientôt</span>

::: info Pas encore en ligne
Le terminal CHECK est en construction et n'est pas encore dans le jeu. Le moteur derrière, [Lean checks](./lean), marche déjà tout seul.
:::

<Fig src="/img/check-install.webp" caption="Un aperçu : le terminal propose d'installer Lean ou Rust quand un repo en a besoin." />

## Comment ça marchera

<div class="steps">

### Lancez le jeu sur votre ordinateur
Le terminal CHECK demande la version terminal, car une page web ne peut pas lancer Lean ou cargo sur votre ordinateur.

### Allez au CHECK dans le bunker
Appuyez sur E devant le terminal CHECK.

### Collez un lien GitHub
`check https://github.com/owner/repo`, puis répondez `y`. Il télécharge seulement ce dont le repo a besoin, puis vérifie hors ligne, avec une barre de progression pendant que Lean compile.

### Lisez le résultat
Une ligne par projet, les premières erreurs avec fichier et ligne, et l'explication de l'IA. Si Lean ou Rust manque, il propose de l'installer.

</div>
