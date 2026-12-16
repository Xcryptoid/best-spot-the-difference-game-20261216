// Game state and rules: levels, timer, lives, hints, score, win/lose.
import { LEVELS, diffCentre } from './levels.js';

export const SCREEN = { TITLE: 'title', PLAY: 'play', PAUSED: 'paused', CLEAR: 'clear', OVER: 'over', WIN: 'win' };

export function createGame() {
  return {
    screen: SCREEN.TITLE,
    levelIndex: 0,
    found: new Set(),
    lives: 3,
    hintsLeft: 0,
    score: 0,
    streak: 0,
    timeLeft: 0,
    message: 'Click a spot that differs between the two pictures!',
    fx: { pop: {}, wrong: null, hint: null },
  };
}

export function levelOf(game) { return LEVELS[game.levelIndex]; }
export function remaining(game) { return levelOf(game).differences.length - game.found.size; }

export function startLevel(game, index, keepScore = false) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  const level = levelOf(game);
  game.found = new Set();
  game.lives = 3;
  game.hintsLeft = level.hints;
  game.streak = 0;
  game.timeLeft = level.time;
  if (!keepScore) game.score = 0;
  game.fx = { pop: {}, wrong: null, hint: null };
  game.screen = SCREEN.PLAY;
  game.message = `Find all ${level.differences.length} differences!`;
}

/** A click at panel-local (x, y). Returns 'found' | 'wrong' | 'ignore'. */
export function clickSpot(game, side, x, y, now) {
  if (game.screen !== SCREEN.PLAY) return 'ignore';
  const level = levelOf(game);
  for (const diff of level.differences) {
    if (game.found.has(diff.id)) continue;
    const c = diffCentre(level, diff);
    if (Math.hypot(x - c.x, y - c.y) <= c.r + 8) {
      game.found.add(diff.id);
      game.fx.pop[diff.id] = now;
      game.streak += 1;
      const gained = 100 + game.streak * 25;
      game.score += gained;
      game.message = remaining(game) === 0
        ? 'That was the last one!'
        : `Found it! +${gained} · ${remaining(game)} to go`;
      if (remaining(game) === 0) {
        game.score += Math.ceil(game.timeLeft) * 5 + game.lives * 150;
        game.screen = game.levelIndex === LEVELS.length - 1 ? SCREEN.WIN : SCREEN.CLEAR;
      }
      return 'found';
    }
  }
  game.lives -= 1;
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.fx.wrong = { side, x, y, at: now };
  game.message = game.lives > 0 ? 'Not there! −1 life, −5 seconds' : 'Out of lives!';
  if (game.lives <= 0) game.screen = SCREEN.OVER;
  return 'wrong';
}

export function useHint(game, now) {
  if (game.screen !== SCREEN.PLAY) return null;
  const level = levelOf(game);
  const left = level.differences.filter((d) => !game.found.has(d.id));
  if (!left.length) return null;
  if (game.hintsLeft <= 0) { game.message = 'No hints left — trust your eyes!'; return null; }
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 50);
  const diff = left[0];
  game.fx.hint = { id: diff.id, at: now };
  game.message = `Hint: ${diff.hint}`;
  return diff;
}

export function tick(game, dt) {
  if (game.screen !== SCREEN.PLAY) return;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = SCREEN.OVER;
    game.message = 'Time up!';
  }
}
