// Level data for Lantern Row: Twin Market Hunt.
// One shared scene description feeds BOTH panels. The right panel is the same
// list with a small set of deliberate mutations applied, so every difference
// is real, countable, and known exactly to the click logic.
// Panel-local coordinates: x 0..600, y 0..520.

const PAL = {
  red: '#e8483f', orange: '#f59a23', gold: '#ffc93c', green: '#3fae6a',
  teal: '#1fa8a0', blue: '#3d7bd9', purple: '#8b5cf6', pink: '#ef6aa5',
  cream: '#fff3d6', brown: '#8a5a33', dark: '#2b2140',
};

function scene(theme, builder) {
  const items = [];
  const add = (id, kind, x, y, s, color, extra = {}) =>
    items.push({ id, kind, x, y, s, color, ...extra });
  builder(add);
  return { theme, items };
}

// A row of small shelf goods (jars / bottles / books) with varied colours.
function shelfRow(add, prefix, kind, y, colors, x0 = 46, step = 52, s = 1) {
  colors.forEach((c, i) => add(`${prefix}${i}`, kind, x0 + i * step, y, s, c));
}

function lanternString(add, prefix, y, colors, sag = 26) {
  colors.forEach((c, i) => {
    const t = i / (colors.length - 1);
    add(`${prefix}${i}`, 'lantern', 44 + t * 512, y + Math.sin(t * Math.PI) * sag, 1, c);
  });
}

const level1 = {
  name: 'Level 1 · Lantern Row Market',
  time: 150, hints: 3,
  ...scene('market', (add) => {
    add('moon', 'moon', 528, 58, 1.15, PAL.gold);
    [[60, 46], [150, 30], [250, 54], [350, 34], [440, 50], [110, 86], [310, 88], [480, 96]]
      .forEach(([x, y], i) => add(`star${i}`, 'star', x, y, 0.8, PAL.cream));
    lanternString(add, 'lampA', 108, [PAL.red, PAL.gold, PAL.teal, PAL.pink, PAL.orange, PAL.purple, PAL.green]);
    lanternString(add, 'lampB', 168, [PAL.teal, PAL.orange, PAL.purple, PAL.gold, PAL.red, PAL.blue], 20);
    add('signTea', 'sign', 118, 226, 1.15, PAL.teal, { label: 'TEA' });
    add('signNoodle', 'sign', 300, 218, 1.15, PAL.red, { label: 'NOODLE' });
    add('signSilk', 'sign', 478, 226, 1.15, PAL.purple, { label: 'SILK' });
    add('clock', 'clock', 300, 60, 1, PAL.cream);
    shelfRow(add, 'jar', 'jar', 318, [PAL.red, PAL.gold, PAL.teal, PAL.pink, PAL.green, PAL.orange, PAL.blue, PAL.purple, PAL.red, PAL.gold], 52, 54);
    shelfRow(add, 'bottle', 'bottle', 392, [PAL.teal, PAL.blue, PAL.green, PAL.purple, PAL.orange, PAL.teal, PAL.pink, PAL.blue, PAL.green], 66, 56);
    add('cat', 'cat', 92, 462, 1.25, '#f2a65a');
    add('plantL', 'plant', 196, 466, 1.1, PAL.green);
    add('crateA', 'crate', 292, 462, 1.15, PAL.brown);
    add('cake', 'cake', 388, 458, 1.15, PAL.pink);
    add('plantR', 'plant', 478, 466, 1.1, PAL.teal);
    add('balloonA', 'balloon', 548, 438, 1.1, PAL.red);
    add('balloonB', 'balloon', 48, 296, 0.95, PAL.blue);
    add('kettle', 'kettle', 540, 326, 0.95, '#d97b3f');
    add('umbrella', 'umbrella', 168, 262, 1, PAL.orange);
    add('fishSign', 'fish', 430, 272, 1, PAL.gold);
  }),
  differences: [
    { id: 'moon', type: 'hide', hint: 'Look at the night sky, top right.' },
    { id: 'lampA3', type: 'color', color: PAL.blue, hint: 'One lantern on the top string changed colour.' },
    { id: 'signNoodle', type: 'label', label: 'NOODLF', hint: 'Read the middle shop sign carefully.' },
    { id: 'jar4', type: 'hide', hint: 'Count the jars on the upper shelf.' },
    { id: 'bottle7', type: 'color', color: PAL.red, hint: 'A bottle on the lower shelf is the wrong colour.' },
    { id: 'cat', type: 'move', dx: 34, dy: 0, hint: 'The market cat has wandered.' },
    { id: 'cake', type: 'scale', s: 0.72, hint: 'Something sweet got smaller.' },
    { id: 'balloonA', type: 'color', color: PAL.purple, hint: 'Check the balloons at the edges.' },
    { id: 'clock', type: 'label', label: 'fast', hint: 'The tower clock tells a different time.' },
  ],
};

const level2 = {
  name: 'Level 2 · Copper Kettle Workshop',
  time: 140, hints: 3,
  ...scene('workshop', (add) => {
    add('window', 'window', 96, 104, 1.5, '#bfe3ff');
    add('clock', 'clock', 500, 96, 1.25, PAL.cream);
    add('signFix', 'sign', 300, 84, 1.3, PAL.orange, { label: 'FIX-IT' });
    lanternString(add, 'bulb', 150, [PAL.gold, PAL.gold, PAL.gold, PAL.gold, PAL.gold, PAL.gold], 16);
    shelfRow(add, 'book', 'book', 232, [PAL.red, PAL.teal, PAL.gold, PAL.purple, PAL.green, PAL.blue, PAL.pink, PAL.orange, PAL.red, PAL.teal], 52, 54);
    shelfRow(add, 'jar', 'jar', 312, [PAL.teal, PAL.orange, PAL.blue, PAL.green, PAL.red, PAL.gold, PAL.purple, PAL.teal, PAL.pink, PAL.blue], 52, 54);
    add('gearA', 'gear', 84, 392, 1.3, '#c98a2d');
    add('gearB', 'gear', 170, 404, 0.95, '#9aa7bd');
    add('kettle', 'kettle', 272, 398, 1.35, '#d97b3f');
    add('plant', 'plant', 366, 404, 1.2, PAL.green);
    add('cat', 'cat', 452, 408, 1.2, '#5b5f6e');
    add('mushroom', 'mushroom', 536, 410, 1.1, PAL.red);
    shelfRow(add, 'bottle', 'bottle', 478, [PAL.blue, PAL.green, PAL.purple, PAL.teal, PAL.orange, PAL.red, PAL.blue, PAL.green, PAL.gold], 66, 56, 0.9);
    add('starDeco', 'star', 300, 150, 1, PAL.gold);
    add('umbrella', 'umbrella', 540, 210, 0.95, PAL.teal);
    add('fishDeco', 'fish', 60, 210, 0.9, PAL.blue);
  }),
  differences: [
    { id: 'window', type: 'color', color: '#ffd9a0', hint: 'The workshop window glows differently.' },
    { id: 'clock', type: 'label', label: 'fast', hint: 'The wall clock is not telling the same time.' },
    { id: 'signFix', type: 'label', label: 'FIX-1T', hint: 'Read the workshop sign letter by letter.' },
    { id: 'book5', type: 'hide', hint: 'A book is missing from the top shelf.' },
    { id: 'jar2', type: 'color', color: PAL.pink, hint: 'One jar on the middle shelf changed colour.' },
    { id: 'gearB', type: 'scale', s: 1.35, hint: 'A gear grew.' },
    { id: 'kettle', type: 'move', dx: -30, dy: 6, hint: 'The copper kettle slid along the bench.' },
    { id: 'cat', type: 'color', color: '#e8e2d4', hint: 'The workshop cat is a different cat entirely.' },
    { id: 'bottle4', type: 'hide', hint: 'Count the bottles on the bottom shelf.' },
    { id: 'mushroom', type: 'color', color: PAL.purple, hint: 'Something in a pot changed colour.' },
  ],
};

const level3 = {
  name: 'Level 3 · Festival of a Hundred Flags',
  time: 130, hints: 2,
  ...scene('festival', (add) => {
    add('moon', 'moon', 66, 56, 1, PAL.cream);
    lanternString(add, 'lampA', 96, [PAL.pink, PAL.gold, PAL.teal, PAL.red, PAL.purple, PAL.orange, PAL.green, PAL.blue], 30);
    lanternString(add, 'lampB', 152, [PAL.green, PAL.red, PAL.blue, PAL.gold, PAL.pink, PAL.teal, PAL.orange], 22);
    [70, 150, 230, 310, 390, 470, 540].forEach((x, i) =>
      add(`flag${i}`, 'flag', x, 214, 1, [PAL.red, PAL.teal, PAL.gold, PAL.purple, PAL.green, PAL.pink, PAL.blue][i]));
    add('signFest', 'sign', 300, 268, 1.35, PAL.red, { label: 'FESTIVAL' });
    add('signCake', 'sign', 104, 282, 1, PAL.pink, { label: 'CAKES' });
    add('signKite', 'sign', 496, 282, 1, PAL.teal, { label: 'KITES' });
    shelfRow(add, 'cake', 'cake', 356, [PAL.pink, PAL.cream, PAL.teal, PAL.gold, PAL.purple, PAL.pink, PAL.green, PAL.cream], 66, 66, 0.95);
    shelfRow(add, 'jar', 'jar', 432, [PAL.gold, PAL.red, PAL.teal, PAL.blue, PAL.orange, PAL.green, PAL.pink, PAL.purple, PAL.gold, PAL.red], 52, 54, 0.95);
    add('balloonA', 'balloon', 44, 330, 1.05, PAL.purple);
    add('balloonB', 'balloon', 556, 330, 1.05, PAL.orange);
    add('cat', 'cat', 150, 492, 1.1, '#f2a65a');
    add('plantL', 'plant', 262, 494, 1, PAL.green);
    add('crate', 'crate', 356, 490, 1.1, PAL.brown);
    add('plantR', 'plant', 452, 494, 1, PAL.pink);
    add('umbrella', 'umbrella', 534, 486, 1, PAL.blue);
    add('starA', 'star', 210, 52, 0.9, PAL.gold);
    add('starB', 'star', 420, 44, 0.9, PAL.cream);
  }),
  differences: [
    { id: 'lampA5', type: 'color', color: PAL.red, hint: 'One lantern on the top string is a repeat colour.' },
    { id: 'flag3', type: 'color', color: PAL.gold, hint: 'A flag in the middle changed colour.' },
    { id: 'signFest', type: 'label', label: 'FESTIVAI', hint: 'Read the big festival sign very carefully.' },
    { id: 'cake5', type: 'hide', hint: 'A cake is missing from the stall.' },
    { id: 'jar7', type: 'color', color: PAL.teal, hint: 'One jar on the lower shelf changed colour.' },
    { id: 'balloonB', type: 'move', dx: 0, dy: -34, hint: 'A balloon is floating higher than it should.' },
    { id: 'cat', type: 'move', dx: 28, dy: 0, hint: 'The festival cat moved.' },
    { id: 'plantR', type: 'color', color: PAL.green, hint: 'A potted plant changed its blooms.' },
    { id: 'starB', type: 'hide', hint: 'A star vanished from the sky.' },
    { id: 'lampB2', type: 'scale', s: 0.7, hint: 'One lantern on the second string shrank.' },
    { id: 'umbrella', type: 'color', color: PAL.red, hint: 'Check the umbrellas at ground level.' },
    { id: 'signKite', type: 'label', label: 'K1TES', hint: 'One small sign has a wrong character.' },
  ],
};

export const LEVELS = [level1, level2, level3];
export const PANEL_W = 600;
export const PANEL_H = 520;

/** Items as drawn on one side: side 0 = original, side 1 = mutated copy. */
export function itemsForSide(level, side) {
  if (side === 0) return level.items;
  const byId = new Map(level.differences.map((d) => [d.id, d]));
  const out = [];
  for (const item of level.items) {
    const d = byId.get(item.id);
    if (!d) { out.push(item); continue; }
    if (d.type === 'hide') continue;
    const copy = { ...item };
    if (d.type === 'color') copy.color = d.color;
    if (d.type === 'label') copy.label = d.label;
    if (d.type === 'move') { copy.x += d.dx; copy.y += d.dy; }
    if (d.type === 'scale') copy.s = d.s;
    out.push(copy);
  }
  return out;
}

/** Click target centre (panel-local) for a difference, averaged over both sides. */
export function diffCentre(level, diff) {
  const item = level.items.find((i) => i.id === diff.id);
  const dx = diff.type === 'move' ? diff.dx / 2 : 0;
  const dy = diff.type === 'move' ? diff.dy / 2 : 0;
  return { x: item.x + dx, y: item.y + dy, r: Math.max(30, 34 * item.s) };
}
