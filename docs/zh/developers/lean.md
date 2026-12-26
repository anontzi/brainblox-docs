# Lean checks

<p class="sub">给一个 GitHub 链接，你自己的电脑就会检查代码：每个 Lean 4 证明由 Lean 本身检查，每个 Rust 项目由 cargo 检查。然后一个小型 AI 用通俗的话解释错误。</p>

<Fig src="/img/check-ok.webp" caption="检查一个仓库：先下载，然后离线运行检查。" />

## 运行

```sh
git clone https://github.com/anontzi/brainblox-lean && cd brainblox-lean
node check.mjs https://github.com/owner/repo
```

| 选项 | 作用 |
|---|---|
| `--install` | 缺少时先安装 Lean（elan）或 Rust（rustup） |
| `VERBOSE=1` | 同时打印构建输出 |
| `CHECK_TIMEOUT_MIN=180` | 构建默认 90 分钟后停止，除非你修改这个值 |

所有项目都通过时退出码为 0。

## 网络

在你运行检查之前不会下载任何东西，运行时也只下载该仓库需要的内容：克隆仓库，以及仓库第一次需要时的 Lean 版本、Lean 包（Mathlib 缓存第一次约 5 GB）和 Rust crate。这些下载先完成，然后工具会提示可以断网，检查和 AI 都离线运行。

## 结果的含义

| 输出 | 含义 |
|---|---|
| `✓ proofs: every proof checked by Lean (12 theorems)` | `lake build` 通过，没有 `sorry` |
| `⚠ proofs: builds, but 2 proofs are left as sorry` | 能构建，但有些证明还没完成 |
| `✓ tool: compiles (Rust)` | `cargo check` 通过 |
| `✗ proofs: 3 errors` | 后面列出错误，包括文件、行号和 Lean 自己的信息 |
| `– tool: skipped, Rust (rustup) is not installed` | 缺少对应工具 |
| `– program: skipped, a Solana program` | 链上程序，安装了 Solana CLI 时用 `cargo build-sbf` 构建 |
| `✗ tool: needs a newer Rust` | 某个依赖需要更新的 Rust（`--install` 会运行 `rustup update`） |

::: tip 结论从不由 AI 给出
通过与否由 Lean 和 cargo 决定。AI 只解释错误，作为小模型它也可能出错。
:::

::: warning 只检查你信任的仓库
构建一个项目会在你的电脑上运行它自己的构建步骤（`lakefile.lean`、`build.rs`、宏）。
:::

## 示例：我们的奖励规则，已证明

仓库里有 `examples/brainblox-rewards`：在 Lean 中证明的奖励分配（9 个定理），例如一次充值发出的永远不会超过奖励池。每次 push 时 GitHub Actions workflow 都会检查 Lean 证明、Rust 检查器和工具的测试。

源码：[github.com/anontzi/brainblox-lean](https://github.com/anontzi/brainblox-lean)
