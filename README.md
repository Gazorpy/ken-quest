# Ken Quest

A location-style kendama game for the browser. Roam a made-up town, find kendama players, and duel them in a game of KEN. Land a trick they can't match and they take a letter. Spell K-E-N and you lose your kendama to them.

- 17 animated tricks, from Big Cup to Lighthouse Flip
- 12 skill games (timing, rhythm, balance, memory and more), drawn from a shuffled deck for every trick step
- Real kendama brands to collect across five rarity tiers, tracked in a dex
- Levels and XP: harder tricks unlock for setting in duels as you level up
- Coins and a shop: mystery boxes, grip and balance upgrades, retry tokens, and selling spare kendamas
- A trick book to watch and practise every trick with nothing at stake
- Three boss rivals on the map (Rook, Vex and Sensei Oda), each locked until you reach their level
- Three new daily challenges every day
- Sound effects made in the browser, with a mute button
- **Real world mode:** tap *Real world* on the map to play on your own streets. Rivals and bosses appear around your real location, and you walk within 50 m of one to duel. Rivals are placed by map position and refresh every 15 minutes, so friends in the same spot see the same players. Town mode is still there for playing indoors.
- Installs to a phone home screen and works offline

## Play

<img src="qr-code.png" alt="QR code linking to the game" width="300">


The game is live at `https://gazorpy.github.io/ken-quest/`.

- **iPhone:** open it in Safari, tap Share, then Add to Home Screen.
- **Android:** open it in Chrome and tap Install on the Bag tab, or use the menu's Install app.

Your bag, level, coins, record and dex are saved on the device.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game: map, duels, tricks, skill games |
| `manifest.webmanifest` | App name, icons and colours for installing |
| `sw.js` | Service worker that caches the game for offline play |
| `icon-*.png`, `apple-touch-icon.png` | App icons |

## Real world mode and privacy

Your location is used only on your device and is never uploaded. The street map is drawn from [OpenFreeMap](https://openfreemap.org) vector tiles (© [OpenMapTiles](https://www.openmaptiles.org/), © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)). Fetching those tiles shows OpenFreeMap roughly which area you are looking at. Duels lock while you are moving faster than walking pace. Watch where you are going, and never play while driving.

Brand names belong to their makers. In-game rarity is made up for play, and the game isn't affiliated with any kendama company.
