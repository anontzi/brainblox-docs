# Play from the terminal

<p class="sub">One command runs the game with Q404 Spark on your own computer, on macOS or Linux.</p>

<div class="steps">

### Run the command

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

It needs Node.js 20 or newer. It puts the game in `~/brainblox` and opens `http://localhost:8000`.

### Turn your internet off
Before the game starts it asks you to go offline, the same as in the browser.

### Use the same key
The terminal version keeps its own storage, so it starts with no key. Press **I have 24 words** and type the words of the key you already use. See [Same key everywhere](../key/same-key).

</div>

## Run an open model instead

Core and Lite run with llama.cpp (on a Mac the script installs it with Homebrew). The model is downloaded once.

```sh
curl -fsSL https://brainblox.world/play-llm.sh | bash            # Core: Qwen3.5-0.8B, 533 MB
curl -fsSL https://brainblox.world/play-llm.sh | bash -s lite    # Lite: SmolLM2-135M, 105 MB
```
