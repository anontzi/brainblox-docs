# Wallet для наград

<p class="sub">Привяжите к ключу ML-DSA публичный адрес wallet Solana, где лежат ваши $BBLX. Один memo, без подключения wallet.</p>

<Fig src="/img/rewards-bind.webp" caption="Вкладка Rewards wallet." small />

<div class="steps">

### Откройте её
Вкладка **Rewards wallet** на странице и в приложении bunker или кнопка в терминале Rewards игры.

### Вставьте адрес wallet
Публичный адрес wallet Solana с вашими $BBLX, и отметьте "I understand this is for good".

### Привяжите навсегда
Нужно быть онлайн. Привязка — один memo, `brainblox bind | wallet <address> | ML-DSA-44`, подписанный вашим ключом ML-DSA и отправленный в Solana Edgenet.

</div>

Награды идут только на привязанный адрес, поэтому привязка чужого адреса ничего не даёт. Засчитывается первая привязка ключа, а wallet принадлежит первому ключу, который его привязал.

::: info Кто-то привязал ваш wallet раньше?
Отправьте 0 SOL с этого wallet на него же в Solana mainnet с memo `brainblox bind <your ML-DSA address>`. Это докажет, что wallet ваш, и скрипт наград это учтёт.
:::

Как считаются награды: [Награды](../play/rewards).
