# Brainblox в Minecraft

<p class="sub">Модель Lite как мир Minecraft Java: один блок — один байт. Небольшой мод позволяет общаться с ИИ и находить транзакцию за любым блоком.</p>

<Fig src="/img/minecraft-tx.webp" caption="/tx на блоке показывает его байт, часть и транзакцию Solana Edgenet, откуда он взят." />

::: info Фанатский проект
Не официальный продукт Minecraft. Не одобрен Mojang или Microsoft и не связан с ними. Нужна своя копия Minecraft: Java Edition.
:::

## Установка

Сначала закройте лаунчер Minecraft (команда не запустится, пока он открыт) и убедитесь, что у вас Node.js 20 или новее.

<Tabs :labels="['macOS и Linux', 'Windows']">
<Tab>

```sh
curl -fsSL https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.sh | bash
```

</Tab>
<Tab>

```powershell
irm https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.ps1 | iex
```

</Tab>
</Tabs>

Она ставит Fabric Loader для Minecraft 1.21.4 с отдельным профилем **Brainblox** (другие ваши миры и моды не трогаются), добавляет Fabric API и мод чата, скачивает мир **Brainblox Lite** и запускает ИИ на вашем компьютере.

Затем: лаунчер → профиль **Brainblox** → Play → Singleplayer → **Brainblox Lite**.

## Команды

| Команда | Что делает |
|---|---|
| `/ask <question>` | спрашивает ИИ на вашем компьютере; последние четыре вопроса и ответа идут вместе, так что уточнения работают |
| `/tx` | какой байт модели — блок, на который вы смотрите, и ссылка на его транзакцию в Edgenet |

## Мир

105 454 432 байта SmolLM2-135M, нарезанные на chunk по 320 × 288 байт с каменными дорожками между ними, примерно 11 090 × 10 002 блока. Цвет и высота берутся из каждого байта, как в игре. Творческий режим, мирный, всегда день.

Пошаговое руководство и исходники: [github.com/anontzi/brainblox-minecraft](https://github.com/anontzi/brainblox-minecraft)
