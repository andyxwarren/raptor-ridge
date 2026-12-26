// Every number and name in Raptor Ridge: areas, rivals, bosses, friends, power-ups, missions, hats, colours and prices.

// ---------- the leader's shapes ----------
// It changes shape by itself when it reaches the level in `at`. parts = crest, spikes and tail fan fixed to its bones.
const CREST = '#ff7a1a', GOLDEN = '#ffd24a', STAR = '#e8dcff';
export const FORMS = [
  { name: 'Scout', at: 1, len: 4.2, skin: 'leader', glow: '#9fe8ff', atk: 1, hp: 1, parts: [] },
  { name: 'Runner', at: 6, len: 5.4, skin: 'leader2', glow: '#6fd0ff', atk: 1.5, hp: 1.4,
    parts: [{ bone: 'Head', at: .2, n: 3, gap: .32, h: 1.6, r: .3, lean: .9, color: CREST }, { bone: 'Neck', at: .1, n: 2, gap: .35, h: 1.28, r: .27, lean: .7, color: CREST }, { bone: 'Tail5', at: .7, n: 2, gap: .45, h: 1.44, r: .3, lean: -.8, color: CREST }] },
  { name: 'Chief', at: 18, len: 6.6, wide: 1.12, skin: 'leader3', glow: '#ffd24a', atk: 2.2, hp: 2,
    parts: [{ bone: 'Head', at: .1, n: 4, gap: .3, h: 2.2, r: .36, lean: 1, color: '#ff5a2a', taper: .8 }, { bone: 'Neck', at: 0, n: 2, gap: .38, h: 1.7, r: .33, lean: .7, color: CREST },
      { bone: 'Shoulders', at: 0, n: 2, gap: .38, h: 1.5, r: .39, lean: .4, color: '#3a6aff' }, { bone: 'Torso', at: 0, n: 4, gap: .42, h: 1.7, r: .42, lean: .4, color: '#3a6aff' }, { bone: 'Hips', at: 0, n: 2, gap: .35, h: 1.4, r: .39, lean: .4, color: '#3a6aff' },
      { bone: 'Tail5', at: .5, n: 3, gap: .4, h: 2, r: .36, lean: -.9, color: '#ff5a2a' }] },
  { name: 'Legend', at: 36, len: 7.8, wide: 1.2, skin: 'leader4', glow: '#c08aff', atk: 3.2, hp: 3,
    parts: [{ bone: 'Head', at: 0, n: 5, gap: .28, h: 2.8, r: .38, lean: 1, color: GOLDEN, taper: .8 }, { bone: 'Neck', at: 0, n: 2, gap: .38, h: 2.1, r: .36, lean: .7, color: GOLDEN },
      { bone: 'Shoulders', at: 0, n: 2, gap: .38, h: 2, r: .42, lean: .4, color: STAR }, { bone: 'Torso', at: 0, n: 4, gap: .42, h: 2.3, r: .46, lean: .4, color: STAR }, { bone: 'Hips', at: 0, n: 2, gap: .35, h: 1.9, r: .42, lean: .4, color: STAR },
      { bone: 'Tail1', at: .1, n: 2, gap: .5, h: 1.4, r: .36, lean: -.4, color: STAR }, { bone: 'Tail2', at: .2, n: 3, gap: .5, h: 1.2, r: .32, lean: -.5, color: GOLDEN }, { bone: 'Tail5', at: .3, n: 4, gap: .4, h: 2.5, r: .38, lean: -.9, color: GOLDEN }] },
];

// ---------- friends ----------
// atk = share of the leader's bite. every = seconds between special moves.
export const PALS = {
  zippy: { model: 'Velociraptor', len: 2.5, x: '#ff8a2a', atk: .3, every: 5, name: 'Zippy', move: 'Pounce', does: 'three quick bites' },
  tooter: { model: 'Parasaurolophus', len: 3.0, x: '#27c7d8', atk: .28, every: 8, name: 'Tooter', move: 'Honk', does: 'dazes rivals nearby' },
  bumper: { model: 'Triceratops', len: 3.1, x: '#b04ae0', atk: .4, every: 7, name: 'Bumper', move: 'Charge', does: 'one mighty bump' },
  spike: { model: 'Stegosaurus', len: 3.4, x: '#8ada3a', atk: .4, every: 6, name: 'Spike', move: 'Tail whirl', does: 'hits everyone close by' },
  stretch: { model: 'Apatosaurus', len: 5.2, x: '#ff82bf', atk: .45, every: 8, name: 'Stretch', move: 'Big stomp', does: 'shakes the ground' },
  dash: { model: 'Velociraptor', len: 2.7, x: '#ffd92a', atk: .36, every: 6, name: 'Dash', move: 'Fetch', does: 'zooms round and gathers food' },
  melody: { model: 'Parasaurolophus', len: 3.2, x: '#a878f0', atk: .3, every: 9, name: 'Melody', move: 'Song', does: 'heals you' },
  blaze: { model: 'TRex', len: 4.0, x: '#ff4a2a', atk: .6, every: 8, name: 'Blaze', move: 'Mighty roar', does: 'a huge blast' },
  frosty: { model: 'Triceratops', len: 3.3, x: '#9adcff', atk: .45, every: 10, name: 'Frosty', move: 'Ice shield', does: 'nothing can hurt you' },
};
// friend names to pick from (never typed)
export const NAMES = ['Zippy', 'Tooter', 'Bumper', 'Spike', 'Stretch', 'Dash', 'Melody', 'Blaze', 'Frosty', 'Biscuit', 'Pickle', 'Noodle', 'Pebble', 'Sprout', 'Waffles', 'Bubbles', 'Rocket', 'Jellybean', 'Doodle', 'Muffin', 'Crumble', 'Pancake', 'Snuggles', 'Wobble', 'Peanut', 'Marmalade', 'Tiddles', 'Squish', 'Conker', 'Custard', 'Nibbles', 'Rumpus'];

// ---------- rivals ----------
// small = easy prey that runs away; power = decides the green, yellow or red dot over its head
export const RIVALS = {
  scuttler: { model: 'Velociraptor', len: 1.6, small: true, hp: 16, atk: 0, food: 3, pieces: 2, speed: 3.2, power: 1, name: 'scuttlers' },
  plodder: { model: 'Stegosaurus', len: 6.2, hp: 130, atk: 6, food: 15, pieces: 5, speed: 2.2, power: 60, name: 'plodders' },
  hornhead: { model: 'Triceratops', len: 6.8, hp: 330, atk: 11, food: 32, pieces: 7, speed: 2.6, power: 150, amber: 1, name: 'hornheads' },
  longneck: { model: 'Apatosaurus', len: 12, hp: 700, atk: 15, food: 60, pieces: 9, speed: 1.8, power: 330, amber: 2, name: 'longnecks' },
  sandskipper: { model: 'Velociraptor', len: 1.9, small: true, hp: 90, atk: 0, food: 10, pieces: 2, speed: 3.6, power: 60, name: 'sandskippers' },
  hooter: { model: 'Parasaurolophus', len: 6.0, hp: 800, atk: 20, food: 48, pieces: 6, speed: 3.0, power: 520, amber: 1, name: 'hooters' },
  rockback: { model: 'Stegosaurus', len: 7.4, hp: 2000, atk: 30, food: 105, pieces: 8, speed: 2.2, power: 900, amber: 2, name: 'rockbacks' },
  mudsnapper: { model: 'Velociraptor', len: 2.1, small: true, hp: 480, atk: 0, food: 30, pieces: 2, speed: 3.8, power: 500, name: 'mudsnappers' },
  swamphorn: { model: 'Triceratops', len: 7.6, hp: 4400, atk: 70, food: 170, pieces: 7, speed: 2.8, power: 2600, amber: 3, name: 'swamphorns' },
  bogneck: { model: 'Apatosaurus', len: 13.5, hp: 9500, atk: 95, food: 360, pieces: 10, speed: 1.9, power: 4400, amber: 5, name: 'bognecks' },
  emberclaw: { model: 'Velociraptor', len: 2.3, small: true, hp: 2400, atk: 0, food: 95, pieces: 2, speed: 4.0, power: 3000, name: 'emberclaws' },
  robot: { model: 'robot', len: 3.2, hp: 9000, atk: 130, food: 220, pieces: 3, speed: 3.0, power: 5500, amber: 4, name: 'robot guards' },
  ashback: { model: 'Stegosaurus', len: 8.2, hp: 15000, atk: 170, food: 620, pieces: 8, speed: 2.3, power: 6200, amber: 6, name: 'ashbacks' },
  cinderneck: { model: 'Apatosaurus', len: 14.5, hp: 27000, atk: 220, food: 1250, pieces: 10, speed: 2.0, power: 9000, amber: 9, name: 'cindernecks' },
};
// moves: the order a boss uses its attacks in. See the boss section of main.js for what each one does.
export const BOSSES = {
  bigrumble: { model: 'TRex', len: 17, hp: 2900, atk: 30, food: 200, pieces: 16, power: 800, amber: 10, crystals: 10, name: 'Big Rumble', tip: 'Run out of the red circles', moves: ['stomp', 'stomp', 'spin'] },
  thunderhorn: { model: 'Triceratops', len: 13, hp: 15000, atk: 62, food: 900, pieces: 18, power: 2400, amber: 20, crystals: 14, name: 'Thunderhorn', tip: 'Dodge his charge, then he gets dizzy!', moves: ['charge', 'bolts', 'charge', 'spin'] },
  spikeking: { model: 'Stegosaurus', len: 15, hp: 72000, atk: 190, food: 4200, pieces: 20, power: 7500, amber: 35, crystals: 18, name: 'Spike King', tip: 'Watch out for falling spikes and green puddles', moves: ['spikes', 'spin', 'puddles', 'stomp'] },
  inferno: { model: 'TRex', len: 20, hp: 210000, atk: 420, food: 9000, pieces: 24, power: 14000, amber: 60, crystals: 25, name: 'Inferno', tip: 'Get out from in front of his fire!', moves: ['fire', 'stomp', 'spikes', 'charge', 'spin'] },
};

// ---------- areas ----------
// Each area lies north of the one before. gate = the wall at its far end, opened by beating its boss.
const D = 142;
export const AREAS = [
  { id: 'meadow', name: 'Fern Meadow', icon: '🌿', z0: 30, z1: -128, boss: 'bigrumble', camp: { x: 0, z: 0 },
    air: '#9ad0ee', rivals: [['scuttler', 22, 0, .5], ['plodder', 8, .3, .6], ['hornhead', 6, .5, .78], ['longneck', 3, .72, .97], ['scuttler', 8, .55, .9]],
    eggs: [{ pal: 'tooter', kind: 2, x: -27, z: -34 }, { pal: 'bumper', kind: 3, x: 31, z: -63 }], boosts: [[17, -27], [-34, -58], [8, -80], [44, -98]], gold: 'plodder' },
  { id: 'canyon', name: 'Sunny Canyon', icon: '🌵', z0: -128, z1: -128 - D, boss: 'thunderhorn', camp: { x: 0, z: -143 },
    air: '#ffd9a8', rivals: [['sandskipper', 20, .16, .75], ['hooter', 9, .22, .66], ['rockback', 7, .45, .95]],
    eggs: [{ pal: 'spike', kind: 2, x: 34, z: -176 }, { pal: 'stretch', kind: 3, x: -38, z: -214 }], boosts: [[-20, -164], [24, -196], [-10, -212], [46, -236]], gold: 'hooter' },
  { id: 'swamp', name: 'Misty Swamp', icon: '🍄', z0: -128 - D, z1: -128 - 2 * D, boss: 'spikeking', camp: { x: 0, z: -285 },
    air: '#b9d8c8', rivals: [['mudsnapper', 20, .16, .75], ['swamphorn', 9, .22, .66], ['bogneck', 6, .45, .95]],
    eggs: [{ pal: 'dash', kind: 4, x: -36, z: -320 }, { pal: 'melody', kind: 3, x: 37, z: -352 }], boosts: [[22, -306], [-24, -336], [12, -354], [-46, -380]], gold: 'swamphorn' },
  { id: 'ember', name: 'Ember Peak', icon: '🌋', z0: -128 - 2 * D, z1: -128 - 3 * D, boss: 'inferno', camp: { x: 0, z: -427 },
    air: '#c79a94', rivals: [['emberclaw', 18, .16, .75], ['robot', 7, .22, .6], ['ashback', 7, .4, .8], ['cinderneck', 4, .6, .95]],
    eggs: [{ pal: 'blaze', kind: 4, x: 38, z: -466 }, { pal: 'frosty', kind: 5, x: -37, z: -498 }], boosts: [[-22, -448], [22, -478], [-10, -496], [46, -520]], gold: 'ashback' },
];
AREAS.forEach((a, i) => { a.i = i; a.arena = { x: 0, z: a.z1 + 24, r: 17 }; });

// ---------- missions: each one finished gives a star for its area ----------
const beat = (icon, what, n, reward) => ({ icon, text: `Beat ${n} ${RIVALS[what].name}`, kind: 'beat', what, n, reward });
const egg = (text, pal, reward) => ({ icon: '🥚', text, kind: 'hatch', what: pal, n: 1, reward });
const boss = (k, reward) => ({ icon: '👑', text: `Beat ${BOSSES[k].name}`, kind: 'beat', what: k, n: 1, reward });
export const MISSIONS = [
  [beat('🦎', 'scuttler', 5, { food: 15 }), { icon: '🧺', text: 'Carry 20 food home', kind: 'carry', n: 20, reward: { amber: 6 } }, { icon: '🌱', text: 'Grow stronger once', kind: 'grow', n: 1, reward: { crystals: 2 } },
    egg('Find an egg and bring it to a nest', 'tooter', { hat: 'party', amber: 4 }), beat('🦕', 'plodder', 3, { amber: 6 }), { icon: '🧬', text: 'Grow to level 6 for a new shape', kind: 'level', n: 6, reward: { crystals: 4 } },
    { icon: '🌾', text: 'Collect from the Food Farm', kind: 'farm', n: 1, reward: { food: 40 } }, { icon: '🏠', text: 'Build something at home', kind: 'build', n: 1, reward: { crystals: 3 } },
    egg('Rescue the second egg', 'bumper', { colour: 'sunset', amber: 6 }), beat('🦏', 'hornhead', 3, { amber: 10 }), boss('bigrumble', { hat: 'crown', crystals: 6 })],
  [{ icon: '⛺', text: 'Carry 80 food to your camp', kind: 'carry', n: 80, reward: { amber: 8 } }, beat('🦎', 'sandskipper', 6, { food: 80 }), egg('Rescue the green friend\'s egg', 'spike', { hat: 'cowboy', amber: 8 }),
    beat('🎺', 'hooter', 5, { crystals: 5 }), { icon: '✨', text: 'Train a friend\'s special move', kind: 'train', n: 1, reward: { amber: 10 } }, { icon: '🧬', text: 'Grow to level 18 for a new shape', kind: 'level', n: 18, reward: { crystals: 6 } },
    egg('Rescue the pink friend\'s egg', 'stretch', { colour: 'candy', amber: 10 }), beat('🪨', 'rockback', 5, { amber: 16 }), boss('thunderhorn', { hat: 'helmet', crystals: 8 })],
  [beat('🐊', 'mudsnapper', 6, { food: 300 }), { icon: '⛺', text: 'Carry 500 food to your camp', kind: 'carry', n: 500, reward: { amber: 14 } }, egg('Rescue the fast friend\'s egg', 'dash', { hat: 'pirate', amber: 14 }),
    beat('🦏', 'swamphorn', 5, { crystals: 8 }), { icon: '🏠', text: 'Build something at home', kind: 'build', n: 1, reward: { crystals: 6 } }, egg('Rescue the singing friend\'s egg', 'melody', { hat: 'flowers', amber: 16 }),
    { icon: '🧬', text: 'Grow to level 36 for your best shape', kind: 'level', n: 36, reward: { colour: 'ocean', crystals: 10 } }, beat('🦕', 'bogneck', 4, { amber: 24 }), boss('spikeking', { hat: 'wizard', crystals: 12 })],
  [beat('🦎', 'emberclaw', 6, { food: 1200 }), beat('🤖', 'robot', 4, { amber: 20 }), egg('Rescue the fiery friend\'s egg', 'blaze', { hat: 'propeller', amber: 20 }), { icon: '⛺', text: 'Carry 3000 food to your camp', kind: 'carry', n: 3000, reward: { crystals: 12 } },
    beat('🔥', 'ashback', 5, { amber: 30 }), egg('Rescue the icy friend\'s egg', 'frosty', { colour: 'galaxy', amber: 24 }), beat('🦕', 'cinderneck', 3, { crystals: 16 }), boss('inferno', { hat: 'star', colour: 'rainbow', crystals: 30 })],
];

// ---------- growing ----------
export const UPG = [
  { id: 'bite', icon: '🦷', name: 'Bite', base: 12, grow: 1.58 },
  { id: 'health', icon: '❤️', name: 'Health', base: 12, grow: 1.58 },
  { id: 'speed', icon: '💨', name: 'Speed', base: 18, grow: 1.68, max: 10 },
  { id: 'cargo', icon: '🧺', name: 'Cargo', base: 10, grow: 1.56 },
];
export const DIFF = [
  { name: 'Easy', rivalAtk: 0, hp: .7, chase: false, food: 1.35 },
  { name: 'Medium', rivalAtk: 1, hp: 1, chase: false, food: 1.1 },
  { name: 'Hard', rivalAtk: 1.6, hp: 1.3, chase: true, food: .9 },
];
// ---------- power-ups ----------
export const BOOSTS = {
  magnet: { icon: '🧲', name: 'Food magnet', time: 16 }, dash: { icon: '⚡', name: 'Super speed', time: 12 }, giant: { icon: '🍄', name: 'Giant!', time: 12 }, shield: { icon: '🛡️', name: 'Bubble shield', time: 14 },
  double: { icon: '✌️', name: 'Double food', time: 20 }, freeze: { icon: '❄️', name: 'Freeze', time: 7 }, fire: { icon: '🔥', name: 'Fire feet', time: 12 }, heal: { icon: '💖', name: 'Full health', time: 0 },
};
// ---------- home building, paid with amber ----------
export const BUILD = {
  nests: { icon: '🪺', name: 'More nests', cost: [12, 40, 90], says: ['3 friends come along', '4 friends come along', '5 friends come along', '6 friends come along'] },
  farm: { icon: '🌾', name: 'Food Farm', cost: [6, 14, 30, 55, 90, 140], says: ['Grows food', 'Grows more food', 'Grows lots of food', 'Grows heaps of food', 'Grows piles of food', 'Grows mountains of food', 'Grows the most food'] },
  bot: { icon: '🤖', name: 'Helper Bot', cost: [8, 18, 36, 70, 110, 160], says: ['Carries a little', 'Carries more', 'Faster', 'Carries lots', 'Super fast', 'Carries heaps', 'The best bot'] },
  look: { icon: '🔭', name: 'Lookout', cost: [10, 26, 60, 110], says: ['Finds power-ups', 'Power-ups last longer', 'Power-ups come back sooner', 'Power-ups last much longer', 'The most power-ups'] },
};
export const TRAIN = [3, 6, 10, 16, 24];   // crystals to train a friend's special move to the next star

// ---------- hats and colours, earned by finishing missions ----------
export const HATS = { party: ['🎉', 'Party hat'], crown: ['👑', 'Crown'], cowboy: ['🤠', 'Cowboy hat'], helmet: ['⛑️', 'Horned helmet'], pirate: ['🏴‍☠️', 'Pirate hat'], flowers: ['🌼', 'Flower crown'], wizard: ['🧙', 'Wizard hat'], propeller: ['🚁', 'Propeller cap'], star: ['🌟', 'Star of the Ridge'] };
export const COLOURS = { none: ['Own colours', '#ffffff', null], sunset: ['Sunset', '#ffb08a', '#ff7a4a'], candy: ['Candy', '#ffb4e4', '#ff6ac8'], ocean: ['Ocean', '#8ad4ff', '#2a9aff'], galaxy: ['Galaxy', '#b89aff', '#8a4aff'], rainbow: ['Rainbow', '#ffffff', 'rainbow'] };
