# Lean checks

<p class="sub">Give it a GitHub link, and your own computer checks the code: every Lean 4 proof by Lean itself, every Rust project by cargo. Then a small AI explains the errors in plain words.</p>

<Fig src="/img/check-ok.webp" caption="Checking a repo: downloads first, then the checks run offline." />

## Run it

```sh
git clone https://github.com/anontzi/brainblox-lean && cd brainblox-lean
node check.mjs https://github.com/owner/repo
```

| Option | What it does |
|---|---|
| `--install` | install Lean (elan) or Rust (rustup) first if missing |
| `VERBOSE=1` | also print the build output |
| `CHECK_TIMEOUT_MIN=180` | builds stop after 90 minutes unless you change it |

The exit code is 0 when every project passes.

## The internet

Nothing is downloaded until you run a check, and then only what that repo needs: the clone, and the first time a repo needs them, its Lean version, Lean packages (Mathlib's cache is about 5 GB the first time) and Rust crates. Those downloads happen first, then the tool says the internet can go off, and the checking and the AI run offline.

## What a result means

| Line | Meaning |
|---|---|
| `✓ proofs: every proof checked by Lean (12 theorems)` | `lake build` passed with no `sorry` |
| `⚠ proofs: builds, but 2 proofs are left as sorry` | it builds, but some proofs are not done |
| `✓ tool: compiles (Rust)` | `cargo check` passed |
| `✗ proofs: 3 errors` | the errors follow, with file, line and Lean's own message |
| `– tool: skipped, Rust (rustup) is not installed` | its tool is missing |
| `– program: skipped, a Solana program` | an on-chain program, built with `cargo build-sbf` when the Solana CLI is installed |
| `✗ tool: needs a newer Rust` | a dependency needs a newer Rust (`--install` runs `rustup update`) |

::: tip Pass or fail is never the AI
Pass or fail comes from Lean and cargo. The AI only explains the errors, and as a small model it can be wrong.
:::

::: warning Only check repos you trust
Building a project runs its own build steps (`lakefile.lean`, `build.rs`, macros) on your computer.
:::

## Example: our rewards rules, proved

The repo includes `examples/brainblox-rewards`: the rewards split proved in Lean (9 theorems), for example that a fill never pays out more than the pool. A GitHub Actions workflow checks the Lean proofs, the Rust checker and the tool's tests on every push.

Source: [github.com/anontzi/brainblox-lean](https://github.com/anontzi/brainblox-lean)
