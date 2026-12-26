# Orders

<p class="sub">一个 order 是 158 个字节（版本 1）、238 个字节（版本 2）或 279 个字节（版本 3，支持 USDC 和兑换），用 ML-DSA-44 离线签名。程序读取同样的字节，在任何资金移动之前检查每个字段。</p>

## 字段

| 字节 | 字段 | 程序检查什么 |
|---|---|---|
| 0–18 | `"brainblox-openrelay"` | 必须一致 |
| 19 | 版本，`1` | 必须一致 |
| 20 | 网络：`1` devnet，`2` mainnet | 必须是程序构建时对应的网络 |
| 21–52 | 程序地址 | 必须是本程序 |
| 53–84 | vault 地址 | 必须是指令中的 vault |
| 85–92 | order 编号 | 必须是 vault 的下一个编号；order 执行后加一 |
| 93–100 | 过期时间（unix 秒） | 超过此时间即拒绝 |
| 101 | 类型：`1` 发送 SOL，`2` 关闭 vault | 未知类型会被拒绝 |
| 102–133 | 目标地址 | 必须是指令中的目标账户 |
| 134–141 | 金额（lamport） | 发送到目标地址；关闭时为 `0` |
| 142–149 | fee（lamport） | 付给发送 order 的人 |
| 150–157 | 最少到账 | 兑换：目标地址至少要收到的数量；其他版本 3 订单为 `0` |
| 158–189 | 销毁代币的 mint（版本 2） | 从 vault 的代币账户销毁；没有则全为零 |
| 190–197 | 销毁数量（版本 2） | 代币最小单位；在 mainnet 上 bunker 写入 69 $BBLX |
| 198–229 | 平台地址（版本 2） | 收取平台费；没有则全为零 |
| 230–237 | 平台费（版本 2） | lamports；bunker 写入 0 |
| 238 | 从 vault 转出的资产（版本 3） | `0` SOL，`1` USDC |
| 239–270 | 兑换买入的代币（版本 3） | 它的 mint；SOL 则全为零 |
| 271–278 | USDC 手续费（版本 3） | 最小单位，转出 USDC 时付给发送 order 的人 |

版本 1 的 order 在所有人使用的 devnet 程序（`eyr2uY8w…`）上运行。版本 2 的 order 在 mainnet 程序及其 devnet 测试副本（`92cERu4E…`）上运行；销毁和平台费与其他字段一样经过签名，任何人都无法跳过或修改。

版本 3 的 order 在 mainnet 程序上运行：kind `3` 转出 USDC，kind `4` 通过 Jupiter 把 SOL 或 USDC 兑换成至少「最少到账」数量的代币。兑换路线由执行者选择；程序检查从 vault 转出的不超过数额，到账的不少于最少到账。

签名为 2,420 字节。一条 `Execute` 指令为 2,579 字节（版本 2 为 2,659 字节），所以要用 v1 交易发送（最多 4,096 字节，自 2026 年 9 月起在 mainnet 上线）。一个带 ML-DSA 校验的 order 大约消耗 275,000 compute units。

## 每个字段的作用

- **程序、网络和 vault** 防止 order 被拿到别处使用。
- **order 编号** 防止重放：每个 order 只按顺序执行一次。被拒绝的 order 不会消耗它的编号。
- **过期时间** 防止有人扣住 order 很久之后再发送。
- **目标地址、金额和 fee** 都已签名，所以没人能改变 SOL 的去向或提高自己的 fee。

## 错误码

| 代码 | 名称 | 含义 |
|---|---|---|
| 3 | WrongVaultAddress | vault 地址与密钥不匹配 |
| 4 | VaultExists | vault 已经创建 |
| 5 | NotAVault | 不是已开启的 vault |
| 6 | WrongDomain | 不是 Brainblox order |
| 7 | WrongNetwork | 为其他网络签名 |
| 8 | WrongProgram | 为其他程序签名 |
| 9 | WrongVault | 为其他 vault 签名 |
| 10 | UnknownKind | 未知的 order 类型 |
| 11 | WrongDestination | 目标地址与签名的不同 |
| 12 | WrongOrderNumber | 已经执行过，或还没轮到 |
| 13 | Expired | order 已过期 |
| 14 | BadSignature | 签名与 vault 的密钥不匹配 |
| 15 | NotEnoughFunds | 超过 vault 的余额或其 rent |
| 16 | BadOrder | 带金额的关闭 order |
| 17 | TooBig | 一个 order 超过 1 SOL 或 100 USDC |
| 18 | BadTokenAccounts | 这个 order 的代币账户不对 |
| 19 | NotEnoughTokens | vault 里的代币少于 order 需要的数量 |
| 20 | BadSwap | 兑换路线做了不允许的事 |
| 21 | TooLittleOut | 兑换得到的少于签名的最少到账 |

完整规范：[ORDER.md](https://github.com/anontzi/brainblox-openrelay/blob/main/ORDER.md)
