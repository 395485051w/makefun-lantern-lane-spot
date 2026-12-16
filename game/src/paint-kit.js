// Shared drawing helpers for every Lantern Lane scene.
// Each scene painter receives a 580x435 canvas context and an `alt` flag:
// alt=false paints the original, alt=true paints the changed picture.

export const W = 580;
export const H = 435;

// Deterministic pseudo-random numbers, so both panels share the same
// background speckle and only the planted differences change.
export function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function starField(ctx, seed, count, maxY, color = "#ffffff") {
  const rand = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * W;
    const y = rand() * maxY;
    const r = 0.8 + rand() * 1.7;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    circle(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

export function sparkle(ctx, x, y, r, color) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y],
    [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28],
    [x - r, y], [x - r * 0.28, y - r * 0.28]], color);
}

export function lantern(ctx, x, y, r, body, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.6);
    g.addColorStop(0, "rgba(255,205,110,0.55)");
    g.addColorStop(1, "rgba(255,205,110,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = "rgba(90,40,20,0.45)";
  ctx.lineWidth = 1.6;
  for (const f of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * 0.82 * Math.cos(f * 1.2)), r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - r * 0.34, y - r - 4, r * 0.68, 6, 2, "#7c4a21");
  roundRect(ctx, x - r * 0.34, y + r - 2, r * 0.68, 6, 2, "#7c4a21");
  line(ctx, x, y + r + 4, x, y + r + 14, "#ffd98a", 2.5);
  circle(ctx, x, y + r + 17, 3, "#ffd98a");
}

export function pineTree(ctx, x, groundY, h, color = "#1d5c46", trunk = "#5b3a24") {
  roundRect(ctx, x - 4, groundY - h * 0.18, 8, h * 0.18, 3, trunk);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.52 - i * 0.12);
    const base = groundY - h * (0.12 + i * 0.26);
    poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x, base - h * 0.42]], color);
  }
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, color);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 30 * scale, 13 * scale, color);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 32 * scale, 14 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 28 * scale, 16 * scale, color);
}

export function flag(ctx, x, y, w, h, color, flip = false) {
  const dir = flip ? -1 : 1;
  poly(ctx, [[x, y], [x + dir * w, y + h * 0.32], [x + dir * w * 0.78, y + h * 0.55],
    [x + dir * w, y + h * 0.8], [x, y + h]], color);
}

export function windowGlow(ctx, x, y, w, h, lit = true) {
  roundRect(ctx, x - 3, y - 3, w + 6, h + 6, 5, "rgba(70,45,25,0.85)");
  roundRect(ctx, x, y, w, h, 3, lit ? "#ffd98a" : "#2c3550");
  line(ctx, x + w / 2, y, x + w / 2, y + h, "rgba(90,55,25,0.8)", 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, "rgba(90,55,25,0.8)", 2);
}

export function text(ctx, value, x, y, size, color, align = "center", weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Avenir Next", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(value, x, y);
}
