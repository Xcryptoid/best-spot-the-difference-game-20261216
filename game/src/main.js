// Lantern Row: Twin Market Hunt — entry point and render loop.
import { createGame, levelOf, tick } from './state.js';
import { drawPanel } from './draw-scene.js';
import { drawFrame, drawOverlay, PANEL_POS, VIEW_W, VIEW_H } from './hud.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

const game = createGame();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) stageShot(shot, game);
else {
  // Show the first market behind the title card so the game sells itself.
  const { startLevel, SCREEN } = await import('./state.js');
  startLevel(game, 0);
  game.screen = SCREEN.TITLE;
  game.message = 'Two pictures, nine sneaky differences. Good hunting!';
}
attachInput(canvas, game, () => performance.now());

// Keep the 1280x800 stage undistorted in any window shape: size the canvas
// element to the largest 8:5 box that fits, centred, so panel clicks map
// exactly onto the drawn pictures at every aspect ratio.
function fitStage() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
  canvas.style.left = `${Math.floor((window.innerWidth - VIEW_W * scale) / 2)}px`;
  canvas.style.top = `${Math.floor((window.innerHeight - VIEW_H * scale) / 2)}px`;
  canvas.style.position = 'fixed';
}
window.addEventListener('resize', fitStage);
fitStage();

let last = performance.now();
let lastStatus = '';
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) tick(game, dt);
  drawFrame(ctx, game);
  const level = levelOf(game);
  drawPanel(ctx, level, 0, PANEL_POS[0].x, PANEL_POS[0].y, game.found, game.fx, now);
  drawPanel(ctx, level, 1, PANEL_POS[1].x, PANEL_POS[1].y, game.found, game.fx, now);
  drawOverlay(ctx, game);
  if (game.message !== lastStatus) { lastStatus = game.message; status.textContent = game.message; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
