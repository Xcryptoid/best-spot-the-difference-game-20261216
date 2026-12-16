// Mouse and keyboard input: panel clicks, HUD buttons, shortcuts.
import { PANEL_W, PANEL_H } from './levels.js';
import { PANEL_POS, BUTTONS, VIEW_W, VIEW_H } from './hud.js';
import { SCREEN, startLevel, clickSpot, useHint } from './state.js';
import { sfx } from './audio.js';

export function attachInput(canvas, game, now) {
  function toView(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width * VIEW_W,
      y: (event.clientY - rect.top) / rect.height * VIEW_H,
    };
  }
  function advance() {
    if (game.screen === SCREEN.TITLE) startLevel(game, 0);
    else if (game.screen === SCREEN.CLEAR) startLevel(game, game.levelIndex + 1, true);
    else if (game.screen === SCREEN.OVER) startLevel(game, game.levelIndex, true);
    else if (game.screen === SCREEN.WIN) startLevel(game, 0);
    else if (game.screen === SCREEN.PAUSED) game.screen = SCREEN.PLAY;
    sfx.click();
  }
  canvas.addEventListener('pointerdown', (event) => {
    const p = toView(event);
    for (const b of BUTTONS) {
      if (p.x < b.x || p.x > b.x + b.w || p.y < b.y || p.y > b.y + b.h) continue;
      if (b.id === 'hint') { if (useHint(game, now())) sfx.hint(); }
      else if (b.id === 'pause') {
        if (game.screen === SCREEN.PLAY) game.screen = SCREEN.PAUSED;
        else if (game.screen === SCREEN.PAUSED) game.screen = SCREEN.PLAY;
        sfx.click();
      } else if (b.id === 'restart') { startLevel(game, game.levelIndex, true); sfx.click(); }
      else if (b.id === 'levels') {
        const i = Math.floor((p.x - b.x - 18) / 180);
        if (i >= 0 && i < 3) { startLevel(game, i, true); sfx.click(); }
      }
      return;
    }
    if (game.screen !== SCREEN.PLAY) { advance(); return; }
    for (let side = 0; side < 2; side++) {
      const o = PANEL_POS[side];
      const x = p.x - o.x, y = p.y - o.y;
      if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) {
        const result = clickSpot(game, side, x, y, now());
        if (result === 'found') {
          if (game.screen === SCREEN.CLEAR || game.screen === SCREEN.WIN) sfx.clear();
          else sfx.found(game.streak);
        } else if (result === 'wrong') {
          if (game.screen === SCREEN.OVER) sfx.over(); else sfx.wrong();
        }
        return;
      }
    }
  });
  window.addEventListener('keydown', (event) => {
    const k = event.key.toLowerCase();
    if (k === 'enter' || k === ' ') { if (game.screen !== SCREEN.PLAY) advance(); }
    else if (k === 'h') { if (useHint(game, now())) sfx.hint(); }
    else if (k === 'p' || k === 'escape') {
      if (game.screen === SCREEN.PLAY) game.screen = SCREEN.PAUSED;
      else if (game.screen === SCREEN.PAUSED) game.screen = SCREEN.PLAY;
    } else if (k === 'r') startLevel(game, game.levelIndex, true);
    else if (k >= '1' && k <= '3') startLevel(game, Number(k) - 1, true);
  });
}
