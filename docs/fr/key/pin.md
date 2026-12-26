# PIN

<p class="sub">Votre clé est verrouillée sur chaque appareil par un PIN à 6 chiffres. Pour revenir, seul le PIN est nécessaire.</p>

## Comment elle est gardée

La seed de la clé n'est stockée que chiffrée : AES-GCM avec une clé dérivée de votre PIN par PBKDF2-SHA256 (310 000 itérations, sel aléatoire). Vos 24 mots servent de sauvegarde pour un nouvel appareil ou un PIN oublié.

## Quand il est demandé

- À la **connexion** sur cet appareil.
- Pour **chaque signature DeFi**, même connecté : aujourd'hui, c'est la signature d'un order de swap, dans le jeu et sur la page du bunker.
- La synchronisation de l'XP ne le demande **pas**.

<Fig src="/img/pin-sign.webp" caption="Signer un order de swap redemande votre PIN." />

## Mauvais PIN

Un mauvais PIN ne signe rien. Après 5 mauvais PIN, il y a une attente qui double à chaque nouvelle erreur. Oublié ? Connectez-vous avec vos 24 mots et choisissez un nouveau PIN.

Chaque endroit que vous utilisez (le navigateur, la version terminal, l'app du bunker) a son propre PIN. Ils peuvent être identiques ou différents : la clé vient des 24 mots, pas du PIN.
