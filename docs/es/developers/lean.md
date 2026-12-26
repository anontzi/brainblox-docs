# Lean checks

<p class="sub">Dale un enlace de GitHub y tu propio ordenador revisa el código: cada prueba de Lean 4 con el propio Lean, cada proyecto Rust con cargo. Luego una pequeña IA explica los errores en palabras simples.</p>

<Fig src="/img/check-ok.webp" caption="Revisando un repo: primero las descargas, luego las revisiones corren sin conexión." />

## Ejecutarlo

```sh
git clone https://github.com/anontzi/brainblox-lean && cd brainblox-lean
node check.mjs https://github.com/owner/repo
```

| Opción | Qué hace |
|---|---|
| `--install` | instala primero Lean (elan) o Rust (rustup) si faltan |
| `VERBOSE=1` | también muestra la salida del build |
| `CHECK_TIMEOUT_MIN=180` | los builds se detienen a los 90 minutos salvo que cambies esto |

El código de salida es 0 cuando todos los proyectos pasan.

## Internet

No se descarga nada hasta que ejecutas una revisión, y entonces solo lo que ese repo necesita: el clon y, la primera vez que un repo los necesita, su versión de Lean, sus paquetes de Lean (la caché de Mathlib ocupa unos 5 GB la primera vez) y sus crates de Rust. Esas descargas van primero; luego la herramienta dice que puedes apagar internet, y las revisiones y la IA corren sin conexión.

## Qué significa un resultado

| Línea | Significado |
|---|---|
| `✓ proofs: every proof checked by Lean (12 theorems)` | `lake build` pasó sin `sorry` |
| `⚠ proofs: builds, but 2 proofs are left as sorry` | compila, pero algunas pruebas no están terminadas |
| `✓ tool: compiles (Rust)` | `cargo check` pasó |
| `✗ proofs: 3 errors` | siguen los errores, con archivo, línea y el mensaje del propio Lean |
| `– tool: skipped, Rust (rustup) is not installed` | falta su herramienta |
| `– program: skipped, a Solana program` | un programa on-chain, compilado con `cargo build-sbf` cuando está instalado el CLI de Solana |
| `✗ tool: needs a newer Rust` | una dependencia necesita un Rust más nuevo (`--install` ejecuta `rustup update`) |

::: tip El veredicto nunca es de la IA
Pasar o fallar lo deciden Lean y cargo. La IA solo explica los errores y, como modelo pequeño, puede equivocarse.
:::

::: warning Revisa solo repos de confianza
Compilar un proyecto ejecuta sus propios pasos de build (`lakefile.lean`, `build.rs`, macros) en tu ordenador.
:::

## Ejemplo: nuestras reglas de recompensas, probadas

El repo incluye `examples/brainblox-rewards`: el reparto de recompensas probado en Lean (9 teoremas), por ejemplo que un llenado nunca paga más que el pool. Un workflow de GitHub Actions revisa las pruebas de Lean, el verificador Rust y los tests de la herramienta en cada push.

Código: [github.com/anontzi/brainblox-lean](https://github.com/anontzi/brainblox-lean)
