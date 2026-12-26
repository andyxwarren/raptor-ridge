// Two looks for the same game: the full one, and a lighter one for old or slow devices. Both are 3D and play the same.
// The lighter one draws at a lower sharpness, uses half-size paintings, a simpler ground, less rain and fewer sparkles.
const KEY = 'raptor-ridge-light';        // 'on' or 'off' if a player chose it in Settings, 'slow' if the game found the device slow
const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set = v => { try { localStorage.setItem(KEY, v); } catch (e) { } };

// iPads that can't go past iPadOS 16 are from 2017 or before. Their Safari lacks URL.canParse, which came with version 17.
const oldApple = /Apple/.test(navigator.vendor || '') && !(window.URL && URL.canParse);
const crashes = window.Trouble ? Trouble.crashes : 0, saved = get();

export const quality = {
  light: saved === 'on' || (saved !== 'off' && (saved === 'slow' || oldApple || crashes > 0)),
  crashes,
  choose(light) { set(light ? 'on' : 'off'); },
  // Called when the game can't keep up even at its lowest sharpness. The cheap parts change now, the rest next time it opens.
  slow() { if (this.light || get() === 'off') return; set('slow'); this.light = true; },
};

// Halves a painting before it goes to the graphics chip, which then needs a quarter of the memory.
export function fit(tex) {
  if (!quality.light) return tex; const im = tex.image, c = document.createElement('canvas'); c.width = Math.max(1, im.width >> 1); c.height = Math.max(1, im.height >> 1);
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); tex.image = c; tex.needsUpdate = true; return tex;
}
