// Deterministic screenshot staging behind ?shot=cover|fresh|hard|clear.
// Each scene drives the real game state (real clicks through clickSpot), so
// the frame is exactly what a player would see mid-game.
import { LEVELS, diffCentre } from './levels.js';
import { startLevel, clickSpot } from './state.js';

function find(game, indexes, now) {
  const level = LEVELS[game.levelIndex];
  for (const i of indexes) {
    const c = diffCentre(level, level.differences[i]);
    clickSpot(game, i % 2, c.x, c.y, now);
  }
}

export function stageShot(name, game) {
  const now = performance.now();
  if (name === 'fresh') {
    startLevel(game, 1);
    game.score = 850;
    game.timeLeft = 132;
    game.message = 'A fresh puzzle: the Copper Kettle Workshop';
  } else if (name === 'hard') {
    startLevel(game, 2);
    game.score = 2140;
    find(game, [0, 3, 6, 8], now);
    game.timeLeft = 74;
    game.lives = 2;
    game.message = 'Festival finale — 8 sneaky differences still hiding!';
  } else if (name === 'clear') {
    startLevel(game, 0);
    game.score = 420;
    find(game, LEVELS[0].differences.map((_, i) => i), now);
    game.timeLeft = 63;
  } else { // cover: level 1 mid-hunt, several found, several still hiding
    startLevel(game, 0);
    game.score = 180;
    find(game, [0, 1, 3, 5], now);
    game.timeLeft = 104;
    game.message = 'Found it! 5 differences still hiding in Lantern Row';
  }
  return game;
}
