// HUD, framing and overlays: title banner, counters, timer, lives, buttons.
import { LEVELS } from './levels.js';
import { levelOf, remaining, SCREEN } from './state.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_POS = [{ x: 24, y: 144 }, { x: 656, y: 144 }];
export const BUTTONS = [
  { id: 'hint', x: 24, y: 700, w: 210, h: 56, label: '💡 HINT  (H)' },
  { id: 'pause', x: 252, y: 700, w: 190, h: 56, label: '⏸ PAUSE  (P)' },
  { id: 'restart', x: 460, y: 700, w: 220, h: 56, label: '↻ RESTART  (R)' },
  { id: 'levels', x: 698, y: 700, w: 558, h: 56, label: '' },
];

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(ctx, s, x, y, size, color = '#fff8e6', align = 'left', weight = 800) {
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}

export function drawFrame(ctx, game) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#1b1440'); g.addColorStop(1, '#33205e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // Bunting across the very top.
  const cols = ['#e8483f', '#ffc93c', '#1fa8a0', '#ef6aa5', '#3d7bd9', '#3fae6a'];
  for (let i = 0; i < 32; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 40, 0); ctx.lineTo(i * 40 + 40, 0); ctx.lineTo(i * 40 + 20, 26);
    ctx.closePath(); ctx.fillStyle = cols[i % cols.length]; ctx.fill();
  }
  const level = levelOf(game);
  text(ctx, '🏮 LANTERN ROW', 28, 58, 40, '#ffc93c');
  text(ctx, 'Twin Market Hunt', 30, 98, 22, '#cfc4f5', 'left', 700);
  text(ctx, level.name, 622, 52, 23, '#ffffff', 'center');

  // Found counter: the number the whole game is about.
  const total = level.differences.length;
  rr(ctx, 872, 34, 384, 88, 16);
  ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,201,60,.65)'; ctx.lineWidth = 2.4; ctx.stroke();
  text(ctx, `FOUND  ${game.found.size} / ${total}`, 896, 62, 31, '#22e584');
  text(ctx, `${remaining(game)} LEFT`, 1232, 62, 31, '#ffc93c', 'right');
  for (let i = 0; i < total; i++) {
    ctx.beginPath(); ctx.arc(910 + i * 34, 100, 11, 0, Math.PI * 2);
    ctx.fillStyle = i < game.found.size ? '#22e584' : 'rgba(255,255,255,.22)';
    ctx.fill();
    if (i < game.found.size) text(ctx, '✓', 910 + i * 34, 101, 14, '#123524', 'center');
  }

  // Timer bar + lives + score row.
  const frac = Math.max(0, game.timeLeft / level.time);
  rr(ctx, 420, 78, 440, 26, 13);
  ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fill();
  rr(ctx, 420, 78, Math.max(26, 440 * frac), 26, 13);
  ctx.fillStyle = frac < 0.22 ? '#ff4040' : frac < 0.45 ? '#f59a23' : '#22e584'; ctx.fill();
  const mm = Math.floor(game.timeLeft / 60), ss = Math.floor(game.timeLeft % 60);
  text(ctx, `⏱ ${mm}:${String(ss).padStart(2, '0')}`, 640, 92, 21, '#1b1440', 'center');
  text(ctx, '❤️'.repeat(Math.max(0, game.lives)) + '🖤'.repeat(Math.max(0, 3 - game.lives)), 420, 118, 20);
  text(ctx, `SCORE ${game.score}`, 640, 118, 20, '#ffe9a8', 'center');
  text(ctx, game.streak > 1 ? `🔥 streak ×${game.streak}` : '', 860, 118, 20, '#ffb26b', 'right');

  text(ctx, '◀  ORIGINAL', PANEL_POS[0].x + 300, 134, 17, '#cfc4f5', 'center', 700);
  text(ctx, 'TWIN  ▶', PANEL_POS[1].x + 300, 134, 17, '#ffc93c', 'center', 700);

  // Footer: message + buttons.
  text(ctx, game.message, 640, 678, 24, '#ffffff', 'center', 700);
  for (const b of BUTTONS) {
    rr(ctx, b.x, b.y, b.w, b.h, 14);
    ctx.fillStyle = b.id === 'hint' ? '#f59a23' : 'rgba(255,255,255,.13)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.stroke();
    if (b.id === 'levels') {
      LEVELS.forEach((lv, i) => {
        const x = b.x + 18 + i * 180;
        rr(ctx, x, b.y + 9, 164, 38, 10);
        ctx.fillStyle = i === game.levelIndex ? '#8b5cf6' : 'rgba(255,255,255,.10)'; ctx.fill();
        text(ctx, `${i + 1} · ${lv.differences.length} diffs`, x + 82, b.y + 29, 19, '#fff', 'center');
      });
    } else {
      const label = b.id === 'hint' ? `💡 HINT ×${game.hintsLeft}  (H)` : b.label;
      text(ctx, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 21, b.id === 'hint' ? '#3a2403' : '#fff8e6', 'center');
    }
  }
  text(ctx, 'Click either picture · H hint · P pause · R restart · 1/2/3 level', 640, 782, 17, '#9d8fd0', 'center', 600);
}

export function drawOverlay(ctx, game) {
  if (game.screen === SCREEN.PLAY) return;
  ctx.fillStyle = 'rgba(16,10,38,.58)';
  ctx.fillRect(0, 128, VIEW_W, 540);
  const level = levelOf(game);
  const cards = {
    [SCREEN.TITLE]: ['🏮 LANTERN ROW', 'Twin Market Hunt', 'Two near-identical market pictures hide sneaky changes.\nClick every difference before time runs out!\nWrong clicks cost a life. Hints are precious.', '▶  CLICK OR PRESS ENTER TO PLAY'],
    [SCREEN.PAUSED]: ['⏸ PAUSED', level.name, 'The market holds its breath…', 'P OR CLICK TO RESUME'],
    [SCREEN.CLEAR]: ['🎉 LEVEL CLEAR!', level.name, `All ${level.differences.length} differences found!\nScore ${game.score} · ${game.lives} lives to spare`, '▶  ENTER FOR THE NEXT LEVEL'],
    [SCREEN.OVER]: ['🌙 MARKET CLOSED', level.name, `${game.message}\nYou found ${game.found.size} of ${level.differences.length}. Score ${game.score}.`, '↻  ENTER TO TRY AGAIN'],
    [SCREEN.WIN]: ['🏆 MASTER OF LANTERN ROW!', 'Every twin picture solved', `Final score ${game.score} — no difference escapes you.`, '▶  ENTER TO PLAY AGAIN'],
  };
  const [title, sub, body, cta] = cards[game.screen];
  rr(ctx, 340, 238, 600, 330, 26);
  ctx.fillStyle = 'rgba(35,24,74,.96)'; ctx.fill();
  ctx.strokeStyle = '#ffc93c'; ctx.lineWidth = 3.4; ctx.stroke();
  text(ctx, title, 640, 300, 40, '#ffc93c', 'center');
  text(ctx, sub, 640, 344, 24, '#cfc4f5', 'center', 700);
  body.split('\n').forEach((line, i) => text(ctx, line, 640, 392 + i * 30, 21, '#fff8e6', 'center', 600));
  rr(ctx, 470, 496, 340, 52, 14);
  ctx.fillStyle = '#22e584'; ctx.fill();
  text(ctx, cta, 640, 523, 19, '#123524', 'center');
}
