# CHECK 终端

<p class="sub">在 bunker 里的终端中进行同样的 Lean 和 Rust 检查，并由 AI 解释结果。</p>

<span class="pill soon">即将推出</span>

::: info 尚未上线
CHECK 终端正在开发中，还没有进入游戏。它背后的引擎 [Lean checks](./lean) 已经可以单独使用。
:::

<Fig src="/img/check-install.webp" caption="预览：仓库需要时，终端会提出安装 Lean 或 Rust。" />

## 将如何工作

<div class="steps">

### 在你的电脑上运行游戏
CHECK 终端需要终端版，因为网页无法在你的电脑上运行 Lean 或 cargo。

### 走到 bunker 里的 CHECK
在 CHECK 终端前按 E。

### 粘贴 GitHub 链接
`check https://github.com/owner/repo`，然后回答 `y`。它只下载该仓库需要的内容，然后离线检查，Lean 构建时会显示进度条。

### 查看结果
每个项目一行，前几个错误附带文件和行号，以及 AI 的解释。如果缺少 Lean 或 Rust，它会提出安装。

</div>
