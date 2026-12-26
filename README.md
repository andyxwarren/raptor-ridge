# Raptor Ridge
A 3D dinosaur game for the browser, on tablets and phones held either way up. Lead a small pack across four lands, bump rivals until they go dizzy, bring the food home, hatch eggs, grow into new shapes and face four giant bosses. No adverts, no purchases, no accounts, no other players. Progress stays on the device.

Open `index.html` through any web server, for example `python3 -m http.server`.

- `js/data.js` holds every number and name: areas, rivals, bosses, friends, missions, prices, difficulty. Start here to change how the game plays.
- `js/land.js` builds the ground, plants, walls and camps; `js/world.js` the dinosaurs and hats; `js/weather.js` day, night and weather.
- `js/main.js` is the game, `js/bosses.js` the boss fights, `js/save.js` the saved games, `js/sound.js` the sounds (all made in code), `js/update.js` new versions and playing offline, `js/trouble.js` the message shown if the game can't start.
- `play.js` is all of those joined into one file that older iPads can read. The page uses it, so change the files in `js/` and rebuild with [esbuild](https://esbuild.github.io).

Drawn with [three.js](https://threejs.org) (MIT licence, see `lib/LICENSE.txt`). The dinosaur models are by [Quaternius](https://quaternius.com) (CC0), with our own painted skins.
