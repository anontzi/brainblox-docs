# 在终端中玩

<p class="sub">一条命令就能在你自己的电脑上运行游戏和完整模型，支持 macOS 和 Linux。</p>

<div class="steps">

### 运行命令

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

需要 Node.js 20 或更新版本。在 Mac 上它会用 Homebrew 安装 llama.cpp。

### 等待下载
它把游戏放到 `~/brainblox`，下载一次模型（533 MB，Core），然后打开 `http://localhost:8000`。

### 断开网络
游戏开始前它会请你离线，和浏览器版一样。

### 使用同一把密钥
终端版有自己的存储，所以一开始没有密钥。点击 **I have 24 words**，输入你已经在用的那把密钥的单词。见 [处处同一把密钥](../key/same-key)。

</div>

::: info 即将推出
在命令中选择 Q404、Lite 或 Core，以及 CHECK 终端，都还没有上线。它们列在 [roadmap](../about/roadmap) 上。
:::
