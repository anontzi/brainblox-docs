# 参与贡献

<p class="sub">这份文档是开放的。任何人都可以纠正错误、更新过时的信息或改进翻译。</p>

每个页面底部都有两个按钮。

<div class="cards">
  <div class="card"><span class="tag">pull request</span><b>✏️ 编辑本页</b><span class="d">自己动手修改。GitHub 会在它的编辑器里打开该页面的文件，并自动在你的账户里创建一份文档副本。修改文字，点击 <b>Propose changes</b>，再点击 <b>Create pull request</b>。我们审核并合并后，网站会自动更新。</span></div>
  <div class="card"><span class="tag">issue</span><b>🐞 报告问题</b><span class="d">告诉我们哪里不对或缺了什么。会打开一个已填好页面和语言的表单；写下你看到的问题，我们来修复。</span></div>
</div>

两种方式都需要一个免费的 GitHub 账户。不需要 git，也不需要安装任何东西。

## 好的修改是怎样的

- **一次修改一个主题。** 修正错别字和新增章节是两个 pull request。
- **事实必须与代码一致。** 附上能证明它的文件、commit 或交易链接。
- **保持简单。** 句子简短，不要夸张。

## 翻译

文档有 English、Français、Русский、中文、Español 和 Bahasa Melayu 版本。每种语言有自己的文件夹：`docs/fr/`、`docs/ru/`、`docs/zh/`、`docs/es/`、`docs/ms/`；英文在 `docs/` 根目录。

以下内容在所有语言中都保留英文，因为它们在游戏和代码里就是这样显示的：

| 保留 | 例子 |
|---|---|
| 技术术语 | vault, relayer, open relay, swap, wallet, order, outbox, yard, bunker, seed, PIN, XP, leaderboard |
| 名称 | Brainblox, Q404, Lite, Core, ML-DSA-44, Solana, Edgenet, devnet, mainnet |
| 代码 | 命令、文件名、函数名、程序地址、错误名 |
| 游戏文字 | 游戏里看到的按钮和消息，例如 **Run in this browser** |

其他内容都要翻译，包括图片说明。英文页面改动时，其他语言在同一次修改中一起更新。

想增加新语言？开一个 issue 并选择 **Translation**。

## 较大的修改

在你的电脑上试运行网站：

```sh
git clone https://github.com/anontzi/brainblox-docs
cd brainblox-docs && npm install
npm run docs:dev
```

然后打开它输出的地址。页面是 `docs/` 中的 Markdown 文件，图片在 `docs/public/img`。
