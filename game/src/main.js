// Lantern Lane — game flow, input, timer, scoring and markers.
// Scenes paint themselves (scene-*.js); this file owns everything that moves.
import { LEVELS, TOTAL_DIFFERENCES } from "./levels.js";
import { W, H } from "./paint-kit.js";
import {
  playFound, playWrong, playHint, playLevelComplete, playTimeUp,
} from "./audio.js";

const els = Object.fromEntries(
  ["levelLabel", "levelName", "remainingCount", "foundLine", "timeLeft",
   "timeBar", "score", "streakLine", "message", "hintButton", "pauseButton",
   "restartButton", "overlay", "overlayKicker", "overlayTitle", "overlayText",
   "overlayStars", "overlayButton", "leftCanvas", "rightCanvas"]
    .map((id) => [id, document.getElementById(id)]));

const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  streak: 1,
  mistakes: 0,
  hintsLeft: 0,
  secondsLeft: 0,
  running: false,
  paused: false,
  finished: false,
  hintIndex: -1,
  hintUntil: 0,
  wrongMarks: [],
  popIndex: -1,
  popAt: 0,
  lens: { x: W / 2, y: H / 2, visible: false },
  lastTick: 0,
};

function level() {
  return LEVELS[state.levelIndex];
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function setMessage(text, kind = "") {
  els.message.textContent = text;
  els.message.className = kind;
}

function updateHud() {
  const total = level().differences.length;
  const remaining = total - state.found.size;
  els.levelLabel.textContent = `Level ${state.levelIndex + 1} of ${LEVELS.length}`;
  els.levelName.textContent = level().name;
  els.remainingCount.textContent = remaining;
  els.foundLine.textContent = `Found ${state.found.size} / ${total}`;
  els.timeLeft.textContent = formatTime(state.secondsLeft);
  const fraction = Math.max(0, state.secondsLeft / level().seconds);
  els.timeBar.style.width = `${fraction * 100}%`;
  els.timeBar.classList.toggle("low", state.secondsLeft <= 20);
  els.score.textContent = state.score.toLocaleString("en-US");
  els.streakLine.textContent =
    `Streak ×${state.streak} · Mistakes ${state.mistakes} · Hints ${state.hintsLeft}`;
  els.hintButton.disabled = state.hintsLeft <= 0 || state.paused;
  els.pauseButton.textContent = state.paused ? "Resume" : "Pause";
}

function drawMarker(ctx, diff, now, index) {
  const pop = index === state.popIndex
    ? Math.max(0, 1 - (now - state.popAt) / 450) : 0;
  const r = diff.r * (0.72 + pop * 0.35);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 6;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#ffcf3f";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  // A tick badge at the top of the ring.
  ctx.fillStyle = "#22c55e";
  ctx.beginPath();
  ctx.arc(diff.x + r * 0.72, diff.y - r * 0.72, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(diff.x + r * 0.72 - 5, diff.y - r * 0.72);
  ctx.lineTo(diff.x + r * 0.72 - 1.5, diff.y - r * 0.72 + 4.5);
  ctx.lineTo(diff.x + r * 0.72 + 5.5, diff.y - r * 0.72 - 4.5);
  ctx.stroke();
  ctx.restore();
}

function drawPanel(canvas, alt, now) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, W, H);
  level().paint(ctx, alt);
  for (const index of state.found) {
    drawMarker(ctx, level().differences[index], now, index);
  }
  if (state.hintIndex >= 0 && now < state.hintUntil) {
    const diff = level().differences[state.hintIndex];
    const pulse = 1 + Math.sin(now / 130) * 0.16;
    ctx.save();
    ctx.strokeStyle = "#5eead4";
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 1.25 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  for (const mark of state.wrongMarks) {
    const age = (now - mark.at) / 650;
    if (age >= 1) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = "#ff5252";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    const s = 13 + age * 7;
    ctx.beginPath();
    ctx.moveTo(mark.x - s, mark.y - s);
    ctx.lineTo(mark.x + s, mark.y + s);
    ctx.moveTo(mark.x + s, mark.y - s);
    ctx.lineTo(mark.x - s, mark.y + s);
    ctx.stroke();
    ctx.restore();
  }
  if (state.lens.visible && !alt) {
    ctx.save();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(state.lens.x, state.lens.y, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#ff6b6b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(state.lens.x, state.lens.y, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#ff6b6b";
    ctx.beginPath();
    ctx.arc(state.lens.x, state.lens.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  if (state.paused && state.running) {
    ctx.fillStyle = "rgba(16,10,34,0.72)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#fff7e6";
    ctx.font = "800 34px 'Avenir Next', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Paused", W / 2, H / 2);
  }
}

function render(now = performance.now()) {
  drawPanel(els.leftCanvas, false, now);
  drawPanel(els.rightCanvas, true, now);
}

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.streak = 1;
  state.mistakes = 0;
  state.hintsLeft = level().hints;
  state.secondsLeft = level().seconds;
  state.running = true;
  state.paused = false;
  state.finished = false;
  state.hintIndex = -1;
  state.wrongMarks = [];
  state.popIndex = -1;
  if (!keepScore) state.score = 0;
  els.overlay.hidden = true;
  setMessage(`${level().tagline} Find ${level().differences.length} differences.`);
  updateHud();
  render();
}

function starsForLevel() {
  const timeBonus = state.secondsLeft / level().seconds;
  if (state.mistakes === 0 && timeBonus > 0.3) return 3;
  if (state.mistakes <= 3) return 2;
  return 1;
}

function showOverlay({ kicker, title, text, stars, button }) {
  els.overlayKicker.textContent = kicker;
  els.overlayTitle.textContent = title;
  els.overlayText.textContent = text;
  els.overlayStars.textContent = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
  els.overlayButton.textContent = button;
  els.overlay.hidden = false;
  els.overlayButton.focus();
}

function completeLevel() {
  state.running = false;
  state.finished = true;
  const timeBonus = Math.round(state.secondsLeft) * 10;
  state.score += timeBonus;
  playLevelComplete();
  updateHud();
  render();
  const last = state.levelIndex === LEVELS.length - 1;
  if (last) {
    showOverlay({
      kicker: "All four hunts complete",
      title: "Master of Lantern Lane",
      text: `You found all ${TOTAL_DIFFERENCES} differences. Final score ` +
        `${state.score.toLocaleString("en-US")} (including a ${timeBonus}-point time bonus).`,
      stars: starsForLevel(),
      button: "Play again",
    });
  } else {
    showOverlay({
      kicker: `Level ${state.levelIndex + 1} complete`,
      title: "Every difference found",
      text: `${level().name} cleared with ${formatTime(state.secondsLeft)} to spare ` +
        `(+${timeBonus} time bonus). Next: ${LEVELS[state.levelIndex + 1].name}.`,
      stars: starsForLevel(),
      button: "Next level",
    });
  }
}

function timeUp() {
  state.running = false;
  state.secondsLeft = 0;
  playTimeUp();
  updateHud();
  render();
  const remaining = level().differences.length - state.found.size;
  showOverlay({
    kicker: "Time up",
    title: "The lanterns dimmed",
    text: `${remaining} difference${remaining === 1 ? "" : "s"} stayed hidden in ` +
      `${level().name}. Take another look — the pictures have not moved.`,
    stars: 0,
    button: "Try this level again",
  });
}

function markAt(x, y) {
  if (!state.running || state.paused || state.finished) return;
  const diffs = level().differences;
  let best = -1;
  let bestDistance = Infinity;
  diffs.forEach((diff, index) => {
    if (state.found.has(index)) return;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance <= diff.r && distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  const now = performance.now();
  if (best >= 0) {
    state.found.add(best);
    state.popIndex = best;
    state.popAt = now;
    if (state.hintIndex === best) state.hintIndex = -1;
    const gained = 100 * state.streak;
    state.score += gained;
    playFound(state.streak);
    state.streak = Math.min(state.streak + 1, 8);
    const remaining = diffs.length - state.found.size;
    setMessage(
      `Found: ${diffs[best].label}. +${gained}` +
      (remaining ? ` — ${remaining} to go.` : "."), "good");
    updateHud();
    render(now);
    if (remaining === 0) completeLevel();
  } else {
    state.mistakes += 1;
    state.streak = 1;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.wrongMarks.push({ x, y, at: now });
    playWrong();
    setMessage("Not a difference — minus 5 seconds. Keep comparing.", "bad");
    updateHud();
    render(now);
    if (state.secondsLeft <= 0) timeUp();
  }
}

function useHint() {
  if (!state.running || state.paused || state.hintsLeft <= 0) return;
  const unfound = level().differences
    .map((_, index) => index)
    .filter((index) => !state.found.has(index));
  if (!unfound.length) return;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 1600;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  playHint();
  setMessage("Hint: watch the dashed ring (−50 points).");
  updateHud();
  render();
}

function togglePause() {
  if (!state.running) return;
  state.paused = !state.paused;
  setMessage(state.paused ? "Paused. The pictures are covered." : "Go — keep hunting.");
  updateHud();
  render();
}

function canvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

for (const canvas of [els.leftCanvas, els.rightCanvas]) {
  canvas.addEventListener("pointerdown", (event) => {
    const point = canvasPoint(event, canvas);
    state.lens = { ...point, visible: false };
    markAt(point.x, point.y);
  });
}

els.hintButton.addEventListener("click", useHint);
els.pauseButton.addEventListener("click", togglePause);
els.restartButton.addEventListener("click", () => startLevel(state.levelIndex));
els.overlayButton.addEventListener("click", () => {
  if (state.finished && state.levelIndex === LEVELS.length - 1) {
    startLevel(0, false);
  } else if (state.finished) {
    startLevel(state.levelIndex + 1);
  } else {
    startLevel(state.levelIndex);
  }
});

window.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 6 : 18;
  const moves = {
    ArrowLeft: [-step, 0], ArrowRight: [step, 0],
    ArrowUp: [0, -step], ArrowDown: [0, step],
  };
  if (moves[event.key]) {
    event.preventDefault();
    state.lens.visible = true;
    state.lens.x = Math.min(W - 8, Math.max(8, state.lens.x + moves[event.key][0]));
    state.lens.y = Math.min(H - 8, Math.max(8, state.lens.y + moves[event.key][1]));
    render();
  } else if (event.key === "Enter" && state.lens.visible) {
    event.preventDefault();
    markAt(state.lens.x, state.lens.y);
  } else if (event.key.toLowerCase() === "h") {
    useHint();
  } else if (event.key.toLowerCase() === "p") {
    togglePause();
  }
});

function frame(now) {
  if (state.running && !state.paused) {
    const elapsed = Math.min(0.1, (now - state.lastTick) / 1000 || 0);
    state.secondsLeft -= elapsed;
    if (state.secondsLeft <= 0) {
      state.lastTick = now;
      timeUp();
    } else {
      updateHud();
      render(now);
    }
  } else if (state.hintIndex >= 0 || state.wrongMarks.length || state.popIndex >= 0) {
    render(now);
  }
  state.wrongMarks = state.wrongMarks.filter((mark) => now - mark.at < 700);
  state.lastTick = now;
  requestAnimationFrame(frame);
}

// Screenshot staging: ?shot=1..4 opens that level mid-hunt, three differences
// already ringed and several still hiding, exactly as a player would see it.
function applyShotMode() {
  const shot = Number(new URLSearchParams(location.search).get("shot"));
  if (!Number.isInteger(shot) || shot < 1 || shot > LEVELS.length) return false;
  startLevel(shot - 1, false);
  const picks = [0, 2, 4].filter((i) => i < level().differences.length);
  state.found = new Set(picks);
  state.score = 300 + shot * 150;
  state.streak = 3;
  state.secondsLeft = Math.round(level().seconds * 0.68);
  state.running = false;
  setMessage(
    `Found ${picks.length} so far — ${level().differences.length - picks.length} ` +
    "differences are still hiding. Click one on either picture.");
  updateHud();
  render();
  return true;
}

if (!applyShotMode()) startLevel(0, false);
requestAnimationFrame(frame);
