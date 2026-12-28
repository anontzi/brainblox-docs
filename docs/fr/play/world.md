# Le monde

<p class="sub">Un bloc est un octet du modèle. Le même fichier construit toujours le même monde.</p>

<Fig src="/img/q404-world.webp" caption="Un monde construit avec les octets de Q404." />

## Comment les octets deviennent des blocs

- Le fichier du modèle est découpé en **chunks**, posés en grille avec des chemins entre eux.
- La **couleur** d'un octet vient de sa valeur : le premier chiffre hexadécimal choisit la teinte, le second la luminosité. Les octets à zéro sont gris.
- La **hauteur** d'un bloc augmente pour certaines valeurs, ce qui donne du relief au monde.
- Un **panneau** devant chaque chunk indique quels morceaux on-chain il contient.

## De quelle transaction vient un bloc

Visez un bloc : la carte affiche son numéro de morceau et l'id de sa transaction. Appuyez sur **O** (sur téléphone, touchez la carte du bloc) pour ouvrir cette transaction dans l'explorateur Solana. Il faut internet, donc cela ne marche qu'en ligne.

Ceci n'apparaît que si le sha256 du modèle chargé correspond à celui on-chain. Tout autre fichier affiche "Not the file on chain".

## Apparence

L'écran de départ a un sélecteur **Look** : **V2 High**, **V2 Lite** ou **Classic**. V2 change seulement l'apparence du monde : ciel et nuages, soleil et ombres douces, rivières bordées d'herbe entre les chunks, ponts en bois, arbres, nage, et le bunker dessiné comme un petit QG. Le jeu est le même dans les trois. `?look=high|lite|classic` dans l'adresse le règle aussi ; les téléphones démarrent en Lite.

## Glitches

Des glitches roses sautillent autour de vous ; ils ne font jamais de mal. Chaque glitch abattu vaut +1 XP. Les tirs visent là où se trouve le viseur.

## Le bunker

Un bunker en béton se trouve à environ 100 blocs du départ. Appuyez sur **E** à la porte pour descendre dans la salle, où se trouvent les terminaux Swap et Rewards. Voir [Bunker](../bunker/).
