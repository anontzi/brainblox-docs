# Lean checks

<p class="sub">Donnez un lien GitHub, et votre propre ordinateur vérifie le code : chaque preuve Lean 4 par Lean lui-même, chaque projet Rust par cargo. Ensuite, une petite IA explique les erreurs en mots simples.</p>

<Fig src="/img/check-ok.webp" caption="Vérification d'un repo : les téléchargements d'abord, puis les vérifications tournent hors ligne." />

## Le lancer

```sh
git clone https://github.com/anontzi/brainblox-lean && cd brainblox-lean
node check.mjs https://github.com/owner/repo
```

| Option | Ce qu'elle fait |
|---|---|
| `--install` | installe d'abord Lean (elan) ou Rust (rustup) s'ils manquent |
| `VERBOSE=1` | affiche aussi la sortie du build |
| `CHECK_TIMEOUT_MIN=180` | les builds s'arrêtent après 90 minutes, sauf si vous changez ceci |

Le code de sortie est 0 quand tous les projets passent.

## Internet

Rien n'est téléchargé tant que vous ne lancez pas de vérification, et alors seulement ce dont le repo a besoin : le clone et, la première fois qu'un repo en a besoin, sa version de Lean, ses paquets Lean (le cache de Mathlib fait environ 5 Go la première fois) et ses crates Rust. Ces téléchargements se font d'abord, puis l'outil dit que vous pouvez couper internet, et les vérifications et l'IA tournent hors ligne.

## Ce que veut dire un résultat

| Ligne | Signification |
|---|---|
| `✓ proofs: every proof checked by Lean (12 theorems)` | `lake build` a réussi sans `sorry` |
| `⚠ proofs: builds, but 2 proofs are left as sorry` | ça compile, mais certaines preuves ne sont pas finies |
| `✓ tool: compiles (Rust)` | `cargo check` a réussi |
| `✗ proofs: 3 errors` | les erreurs suivent, avec fichier, ligne et le message de Lean |
| `– tool: skipped, Rust (rustup) is not installed` | son outil manque |
| `– program: skipped, a Solana program` | un programme on-chain, compilé avec `cargo build-sbf` quand le CLI Solana est installé |
| `✗ tool: needs a newer Rust` | une dépendance demande un Rust plus récent (`--install` lance `rustup update`) |

::: tip Le verdict ne vient jamais de l'IA
Réussite ou échec vient de Lean et de cargo. L'IA ne fait qu'expliquer les erreurs et, comme petit modèle, elle peut se tromper.
:::

::: warning Ne vérifiez que des repos de confiance
Compiler un projet lance ses propres étapes de build (`lakefile.lean`, `build.rs`, macros) sur votre ordinateur.
:::

## Exemple : nos règles de récompenses, prouvées

Le repo contient `examples/brainblox-rewards` : la répartition des récompenses prouvée en Lean (9 théorèmes), par exemple qu'un remplissage ne paie jamais plus que le pool. Un workflow GitHub Actions vérifie les preuves Lean, le vérificateur Rust et les tests de l'outil à chaque push.

Source : [github.com/anontzi/brainblox-lean](https://github.com/anontzi/brainblox-lean)
