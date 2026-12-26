# Outbox

<p class="sub">Каждый подписанный вами order и где он сейчас.</p>

Outbox — терминал рядом со Swap в bunker игры. Он показывает ваши подписанные order:

| Статус | Значение |
|---|---|
| Signed · waiting to send | Подписан офлайн, ещё не отправлен. Включите интернет и нажмите Send |
| Sending… | Отправляется |
| Waiting for your deposit | Отправлен; показан адрес депозита с QR-кодом |
| Deposit seen | 1Click увидел ваш депозит |
| Swapping | 1Click выполняет swap |
| Done | Доставлено получателю |
| Deposit too small | Депозит меньше, чем требует order |
| Refunded | Возвращено на адрес возврата |
| Failed | Swap не удался |
| Cancelled | Отменён |
| Not sent | Отправка не удалась; order пишет причину |

Когда депозит виден, swap завершается на стороне 1Click сам, так что можно уйти офлайн; Outbox покажет результат, когда игра снова будет онлайн.

В Outbox также есть кнопка **Rewards wallet**. См. [Wallet для наград](./rewards-wallet).
