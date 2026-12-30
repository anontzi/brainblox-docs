# 几个大脑

<p class="sub">游戏由我们自己的聊天模型驱动。另外三个模型存放在 Solana 上。</p>

## Q404 Spark

我们自己的模型，由 Brainblox 从零训练：1040 万参数，文件 20 MB，在浏览器里用纯 JavaScript 运行。它能回答关于 Brainblox 的问题，认识加密领域的知名人物，不知道时会直说，也能读取 swap 订单。仅支持英语。它非常小：可能出错，拼写错误也可能让它理解偏。**已在 Solana 主网**，共 28,928 块，附[清单](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq)。

浏览器版、终端版游戏以及地堡里的 Assistant 都使用它。

单独运行： [Ollama](https://ollama.com/brainblox/q404-spark) · [Hugging Face](https://huggingface.co/brainblox/q404-spark) · [npm](https://www.npmjs.com/package/q404-spark)

```
ollama run brainblox/q404-spark
npx q404-spark "What is Brainblox?"
```

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

我们只用来读取 swap 订单的模型：3.8 MB，以 5,218 笔 memo 交易存在 Solana 主网，清单用 ML-DSA-44 签名。Spark 读不出的订单由它兜底，也发布在 [npm 和 Hugging Face](../developers/q404)。

## Solana 上的开放模型

- **Lite** <span class="pill">Edgenet</span>: SmolLM2-135M，105.5 MB，25,746 个分片，在 Edgenet 上。也是 [Minecraft 地图](../developers/minecraft)。
- **Core** <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>: Qwen3.5-0.8B，533 MB，130,010 个分片，在 Edgenet 上，也在 devnet 上，由我们的程序逐片验证 ML-DSA-44 签名。

两者都从[终端](./terminal)运行。
