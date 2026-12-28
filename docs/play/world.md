# The world

<p class="sub">One block is one byte of the model. The same file always builds the same world.</p>

<Fig src="/img/q404-world.webp" caption="A world built from Q404's bytes." />

## How bytes become blocks

- The model file is cut into **chunks**, laid out in a grid with paths between them.
- A byte's **color** comes from its value: the first hex digit picks the hue, the second the lightness. Zero bytes are gray.
- A block's **height** grows for some byte values, so the world has texture.
- A **sign** in front of every chunk says which on-chain pieces it holds.

## Which transaction a block came from

Point at a block: the card shows its piece number and transaction id. Press **O** (on a phone, tap the block card) to open that transaction on the Solana explorer. It needs the internet, so it only works while you are online.

This is shown only when the sha256 of the whole loaded model matches the one on chain. Any other file shows "Not the file on chain".

## Looks

The start screen has a **Look** switch: **V2 High**, **V2 Lite** or **Classic**. V2 only changes how the world looks: sky and clouds, sunlight and soft shadows, rivers with grass banks in the gaps between chunks, wooden bridges, trees, swimming, and the bunker drawn as a small headquarters. The game is the same in all three. `?look=high|lite|classic` in the address sets it too; phones start in Lite.

## Glitches

Pink glitches hop around near you; they never hurt you. Every glitch you shoot down is +1 XP. Shots aim where the crosshair is.

## The bunker

A concrete bunker stands about 100 blocks from the start. Press **E** at the door to go down into the room, where the Swap and Rewards terminals are. See [Bunker](../bunker/).
