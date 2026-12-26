# Play from the terminal

<p class="sub">One command runs the game and the full model on your own computer, on macOS or Linux.</p>

<div class="steps">

### Run the command

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

It needs Node.js 20 or newer. On a Mac it installs llama.cpp with Homebrew.

### Wait for the download
It puts the game in `~/brainblox`, downloads the model once (533 MB, Core) and opens `http://localhost:8000`.

### Turn your internet off
Before the game starts it asks you to go offline, the same as in the browser.

### Use the same key
The terminal version keeps its own storage, so it starts with no key. Press **I have 24 words** and type the words of the key you already use. See [Same key everywhere](../key/same-key).

</div>

::: info Coming
Choosing Q404, Lite or Core from the command and the CHECK terminal are not live yet. They are listed on the [roadmap](../about/roadmap).
:::
