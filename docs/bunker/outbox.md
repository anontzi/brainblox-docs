# Outbox

<p class="sub">Every order you signed, and where it is.</p>

The Outbox is the terminal next to Swap in the game's bunker. It lists your signed orders:

| Status | Meaning |
|---|---|
| Signed · waiting to send | Signed offline, not sent yet. Turn the internet on and press Send |
| Sending… | Being sent |
| Waiting for your deposit | Sent; the deposit address is shown with a QR code |
| Deposit seen | 1Click saw your deposit |
| Swapping | 1Click is swapping |
| Done | Delivered to the recipient |
| Deposit too small | The deposit was less than the order needs |
| Refunded | Sent back to the refund address |
| Failed | The swap failed |
| Cancelled | Cancelled |
| Not sent | Sending went wrong; the order says why |

After the deposit is seen, the swap finishes on 1Click's side by itself, so you can go offline; the Outbox shows the result the next time the game is online.

The Outbox also has a **Rewards wallet** button. See [Rewards wallet](./rewards-wallet).
