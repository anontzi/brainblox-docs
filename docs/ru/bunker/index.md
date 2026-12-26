# Страница и приложение Bunker

<p class="sub">Bunker — место, где делают swap. Он есть в игре, на отдельной странице brainblox.world/bunker и как отдельное приложение.</p>

## Три места, один код

| | Где | Что |
|---|---|---|
| В игре | Бетонный bunker примерно в 100 блоках от старта; нажмите E у двери | Терминалы Swap и Outbox |
| Страница bunker | [brainblox.world/bunker](https://brainblox.world/bunker) | Вкладки: Vault, Assistant, Swap, Rewards wallet, Teach Q404 |
| Приложение bunker | [brainblox.world/bunker](https://brainblox.world/bunker), установка из браузера | Та же страница как устанавливаемое приложение, которое открывается без интернета после первого визита |

Все три подписывают одним ключом ML-DSA-44 и используют один и тот же код order и подписи.

## Правило интернета

Order создаются и подписываются **офлайн**, отправляются **онлайн**, затем вы снова уходите **офлайн**.

<div class="fig-row">
<Fig src="/img/gate-online.webp" caption="Онлайн: форма заблокирована, пока вы не уйдёте офлайн." />
<Fig src="/img/gate-signed.webp" caption="Подписано офлайн: ждёт, пока вы включите интернет для синхронизации." />
</div>

Прежде чем попросить вас уйти офлайн, bunker проверяет, что всё работает без сети (модель Q404 загружена, а в приложении все файлы сохранены на устройстве).

## Страницы раздела

<div class="cards">
  <a class="card" href="./assistant"><b>Assistant</b><span class="d">Опишите swap своими словами.</span></a>
  <a class="card" href="./swap"><b>Swap</b><span class="d">Ручная форма и шаги.</span></a>
  <a class="card" href="./outbox"><b>Outbox</b><span class="d">Подписанные order и их статус.</span></a>
  <a class="card" href="./rewards-wallet"><b>Wallet для наград</b><span class="d">Привяжите wallet с вашими $BBLX.</span></a>
</div>
