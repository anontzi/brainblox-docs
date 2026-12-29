# 从终端游玩

<p class="sub">一条命令即可在你自己的电脑上运行带 Q404 Spark 的游戏，支持 macOS 和 Linux。</p>

<div class="steps">

### 运行命令

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

需要 Node.js 20 或更高版本。游戏安装到 `~/brainblox`，并打开 `http://localhost:8000`。

### 断开网络
开始前会要求你离线，和浏览器版一样。

### 使用同一把密钥
终端版有自己的存储，所以一开始没有密钥。点击 **I have 24 words**，输入你已在用的密钥单词。参见[处处同一把密钥](../key/same-key)。

</div>

## 或改用开放模型

Core 和 Lite 通过 llama.cpp 运行（在 Mac 上脚本会用 Homebrew 安装）。模型只下载一次。

```sh
curl -fsSL https://brainblox.world/play-llm.sh | bash            # Core: Qwen3.5-0.8B, 533 MB
curl -fsSL https://brainblox.world/play-llm.sh | bash -s lite    # Lite: SmolLM2-135M, 105 MB
```
