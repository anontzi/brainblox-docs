# CHECK terminal

<p class="sub">The same Lean and Rust checks from a terminal inside the bunker, with the AI explaining the result.</p>

<span class="pill soon">Coming</span>

::: info Not live yet
The CHECK terminal is being built and is not in the live game yet. The engine behind it, [Lean checks](./lean), works today on its own.
:::

<Fig src="/img/check-install.webp" caption="A preview: the terminal offers to install Lean or Rust when a repo needs it." />

## How it will work

<div class="steps">

### Run the game on your computer
The CHECK terminal needs the terminal version, because a web page cannot run Lean or cargo on your computer.

### Walk to CHECK in the bunker
Press E at the CHECK terminal.

### Paste a GitHub link
`check https://github.com/owner/repo`, then answer `y`. It downloads only what that repo needs, then checks offline, with a progress bar while Lean builds.

### Read the result
One line per project, the first errors with file and line, and the AI's explanation. If Lean or Rust is missing, it offers to install it.

</div>
