// Saved games, kept only on this device. Players are pictures, never typed names. Each player has up to six saved games.
// Shape: { v: 1, sound: true, view: 0, last: { p, id }, players: { zippy: [ { id, at, S } ] } }. Keep this shape once children are playing.
const KEY = 'raptor-ridge-save';
export const PLAYERS = ['zippy', 'tooter', 'bumper', 'spike', 'stretch', 'melody', 'blaze', 'frosty'];
export const MAX = 6;
let db = { v: 1, sound: true, view: 0, last: null, players: {} };
export const isTest = new URLSearchParams(location.search).has('test');
try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.players && !isTest) db = Object.assign(db, j); } catch (e) { }
function put() { if (isTest) return true; try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } }
const sane = S => S && typeof S === 'object' && S.upg && Array.isArray(S.friends);
export const save = {
  db, put,
  games: p => (db.players[p] || []).slice().sort((a, b) => b.at - a.at),
  find: (p, id) => (db.players[p] || []).find(g => g.id === id),
  add(p, S) { const l = db.players[p] = db.players[p] || []; if (l.length >= MAX) return null; const g = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: Date.now(), S }; l.push(g); put(); return g; },
  write(p, id, S) { const g = save.find(p, id); if (!g) return false; g.S = S; g.at = Date.now(); db.last = { p, id }; return put(); },
  copy(p, id) { const g = save.find(p, id); return g && save.add(p, JSON.parse(JSON.stringify(g.S))); },
  remove(p, id) { db.players[p] = (db.players[p] || []).filter(g => g.id !== id); if (db.last && db.last.id === id) db.last = null; put(); },
  // a saved game as a file, to keep or move to another device
  file(p, id) {
    const g = save.find(p, id); if (!g) return; const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ game: 'raptor-ridge', v: 1, S: g.S })], { type: 'application/json' })); a.download = `raptor-ridge-${p}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  async open(p, file) { try { const j = JSON.parse(await file.text()); if (j.game !== 'raptor-ridge' || !sane(j.S)) return null; return save.add(p, j.S); } catch (e) { return null; } },
};
