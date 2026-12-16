// Level 4 — The Rooftop Observatory, after midnight.
// alt=true changes exactly the nine things listed in levels.js.
import {
  W, H, seeded, skyGradient, circle, ellipse, roundRect, poly, line,
  starField, sparkle, lantern, windowGlow, text, flag,
} from "./paint-kit.js";

function nightSky(ctx, alt) {
  skyGradient(ctx, [[0, "#101736"], [0.55, "#1d2a5e"], [1, "#3a2a63"]]);
  starField(ctx, 271828, 110, 300);
  // A ringed planet hangs over the dome; its ring tilts the other way when changed.
  circle(ctx, 472, 74, 27, "#f2c894");
  circle(ctx, 462, 64, 7, "#e0aa6e");
  circle(ctx, 484, 84, 5, "#e0aa6e");
  ctx.strokeStyle = alt ? "#ffd166" : "#c4b5fd";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(472, 74, 52, 15, alt ? 0.42 : -0.42, 0, Math.PI * 2);
  ctx.stroke();
  // Constellation of a little kite; one star moves in the changed picture.
  const stars = alt
    ? [[92, 62], [132, 44], [168, 76], [140, 112], [104, 104]]
    : [[92, 62], [132, 44], [168, 76], [128, 118], [104, 104]];
  ctx.strokeStyle = "rgba(196,181,253,0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  for (const [x, y] of stars) sparkle(ctx, x, y, 8, "#e9e4ff");
  // Crescent moon, top left.
  circle(ctx, 44, 46, 21, "#ffe9b0");
  circle(ctx, 56, 40, 18, "#141b40");
  // Shooting star.
  line(ctx, 292, 44, 344, 74, "rgba(255,255,255,0.85)", 3.5);
  sparkle(ctx, 348, 76, 9, "#ffffff");
}

function cityRoofs(ctx) {
  const blocks = [
    [0, 252, 92, 150, "#23204a"], [486, 236, 94, 166, "#262152"],
    [404, 282, 86, 120, "#201c44"],
  ];
  for (const [x, y, w, h, color] of blocks) {
    roundRect(ctx, x, y, w, h, 5, color);
    poly(ctx, [[x - 4, y + 4], [x + w / 2, y - 24], [x + w + 4, y + 4]], "#17143a");
  }
  windowGlow(ctx, 18, 282, 20, 26, true);
  windowGlow(ctx, 52, 318, 20, 26, false);
  windowGlow(ctx, 512, 272, 20, 26, true);
  windowGlow(ctx, 540, 318, 20, 26, true);
  windowGlow(ctx, 430, 310, 20, 26, false);
  // Chimneys with curling smoke.
  roundRect(ctx, 62, 214, 18, 34, 3, "#3a3566");
  for (const [x, y, r] of [[72, 202, 8], [82, 186, 11], [96, 168, 14]]) {
    circle(ctx, x, y, r, "rgba(220,225,255,0.5)");
  }
}

function dome(ctx, alt) {
  // Observatory building and its great dome.
  roundRect(ctx, 118, 268, 196, 134, 8, "#4a3a72");
  for (let i = 1; i < 5; i++) line(ctx, 118, 268 + i * 27, 314, 268 + i * 27, "rgba(0,0,0,0.22)", 3);
  ctx.fillStyle = "#8d99c9";
  ctx.beginPath();
  ctx.ellipse(216, 272, 112, 104, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(40,36,90,0.55)";
  ctx.lineWidth = 4;
  for (const f of [-0.66, -0.33, 0.33, 0.66]) {
    ctx.beginPath();
    ctx.ellipse(216, 272, 112 * Math.abs(f) + 8, 104, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  // The dome slit is open in the original, shuttered when changed.
  if (alt) {
    roundRect(ctx, 204, 166, 26, 108, 12, "#6b77ad");
    line(ctx, 217, 170, 217, 270, "#454f82", 4);
  } else {
    roundRect(ctx, 204, 166, 26, 108, 12, "#141b40");
    sparkle(ctx, 217, 196, 8, "#ffffff");
    circle(ctx, 212, 232, 2.6, "#ffffff");
    circle(ctx, 223, 252, 2.2, "#ffffff");
  }
  roundRect(ctx, 108, 264, 216, 16, 7, "#5d4a8a");
  // Door and round window.
  roundRect(ctx, 192, 330, 48, 72, 20, "#2e2150");
  circle(ctx, 232, 368, 4.5, "#ffc857");
  circle(ctx, 152, 322, 19, "#ffd98a");
  ctx.strokeStyle = "#2e2150";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(152, 322, 19, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 133, 322, 171, 322, "#2e2150", 3.5);
  line(ctx, 152, 303, 152, 341, "#2e2150", 3.5);
  // Small flag on the dome changes colour.
  line(ctx, 216, 168, 216, 138, "#d9d4ff", 4);
  flag(ctx, 216, 136, 34, 20, alt ? "#2dd4bf" : "#ff6b6b");
  circle(ctx, 216, 136, 4, "#ffc857");
}

function telescope(ctx, alt) {
  const pivotX = 392;
  const pivotY = 318;
  // Tripod.
  line(ctx, pivotX, pivotY, pivotX - 38, 402, "#8a5a33", 8);
  line(ctx, pivotX, pivotY, pivotX + 40, 402, "#8a5a33", 8);
  line(ctx, pivotX, pivotY, pivotX + 2, 404, "#6b421f", 8);
  // Brass tube aimed at the planet; its stripe changes colour.
  ctx.save();
  ctx.translate(pivotX, pivotY);
  ctx.rotate(-0.62);
  roundRect(ctx, -18, -20, 148, 40, 16, "#c98f3d");
  roundRect(ctx, 96, -23, 34, 46, 12, "#a8731a");
  roundRect(ctx, 34, -20, 18, 40, 4, alt ? "#2dd4bf" : "#e63946");
  roundRect(ctx, -44, -11, 28, 22, 8, "#8a5a33");
  circle(ctx, 130, 0, 13, "#bdeffb");
  ctx.restore();
  circle(ctx, pivotX, pivotY, 13, "#7c4a21");
  circle(ctx, pivotX, pivotY, 6, "#ffc857");
  // Finder scope on top.
  ctx.save();
  ctx.translate(pivotX + 26, pivotY - 42);
  ctx.rotate(-0.62);
  roundRect(ctx, -8, -8, 62, 16, 7, "#8d99c9");
  ctx.restore();
}

function terrace(ctx, alt) {
  // Rooftop floor, railing and string lights.
  ctx.fillStyle = "#33255c";
  ctx.fillRect(0, 402, W, H - 402);
  line(ctx, 0, 402, W, 402, "#57436e", 4);
  for (let x = 16; x < W; x += 42) line(ctx, x, 402, x, 374, "#57436e", 5);
  line(ctx, 0, 374, W, 374, "#6b5590", 6);
  ctx.strokeStyle = "rgba(16,10,34,0.9)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(352, 148);
  ctx.quadraticCurveTo(466, 206, 580, 140);
  ctx.stroke();
  const bulbColors = ["#ffd166", "#ff8fab", "#5eead4", "#c4b5fd", "#ffb703", "#ff9770"];
  for (let i = 0; i < 6; i++) {
    const t = 0.08 + i * 0.17;
    const x = 352 + t * 228;
    const y = 148 + Math.sin(t * Math.PI) * 36 - t * 8;
    line(ctx, x, y, x, y + 12, "#171126", 2.5);
    // The fourth bulb changes colour.
    const color = i === 3 ? (alt ? "#3ddc84" : "#ff5252") : bulbColors[i];
    lantern(ctx, x, y + 26, 12, color);
  }
}

function chartTable(ctx, alt) {
  // Table with a star chart; the chart's comet gains a tail when changed.
  roundRect(ctx, 322, 356, 104, 12, 5, "#7c4a21");
  line(ctx, 334, 368, 330, 404, "#5b3a24", 7);
  line(ctx, 414, 368, 418, 404, "#5b3a24", 7);
  ctx.save();
  ctx.translate(374, 342);
  ctx.rotate(-0.05);
  roundRect(ctx, -46, -26, 92, 40, 5, "#fff7e6");
  circle(ctx, -22, -6, 13, "#c4b5fd");
  ctx.strokeStyle = "#7b5ea7";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(-22, -6, 20, 6, -0.4, 0, Math.PI * 2);
  ctx.stroke();
  sparkle(ctx, 18, -14, 7, "#f2a541");
  sparkle(ctx, 32, 2, 5.5, "#7b5ea7");
  sparkle(ctx, 6, 6, 5, "#2a9d8f");
  if (alt) {
    line(ctx, 24, -10, 42, -22, "#f2a541", 4);
    line(ctx, 26, -6, 44, -14, "#ffc857", 3);
  }
  ctx.restore();
  // Mug of cocoa beside the chart, steam curling up.
  roundRect(ctx, 432, 336, 24, 22, 5, "#e63946");
  ctx.strokeStyle = "#e63946";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(460, 347, 8, -1.2, 1.2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(440, 330);
  ctx.bezierCurveTo(434, 318, 448, 312, 442, 300);
  ctx.stroke();
}

function owl(ctx, alt) {
  const x = 96;
  const y = 330;
  // Perched on a stack of astronomy books.
  const books = [[-34, 52, "#2a9d8f"], [-30, 36, "#e76f51"], [-26, 20, "#7b5ea7"]];
  for (const [dx, dy, color] of books) {
    roundRect(ctx, x + dx, y + dy, 68, 16, 4, color);
    line(ctx, x + dx + 8, y + dy, x + dx + 8, y + dy + 16, "rgba(255,255,255,0.55)", 4);
  }
  ellipse(ctx, x, y, 27, 32, "#8a5a8f");
  ellipse(ctx, x, y + 10, 17, 20, "#e9ddff");
  poly(ctx, [[x - 22, y - 22], [x - 12, y - 38], [x - 4, y - 24]], "#8a5a8f");
  poly(ctx, [[x + 22, y - 22], [x + 12, y - 38], [x + 4, y - 24]], "#8a5a8f");
  circle(ctx, x - 11, y - 12, 10, "#ffffff");
  circle(ctx, x + 11, y - 12, 10, "#ffffff");
  // Wide awake in the original, fast asleep when changed.
  if (alt) {
    ctx.strokeStyle = "#2b1c3a";
    ctx.lineWidth = 3.5;
    for (const dx of [-11, 11]) {
      ctx.beginPath();
      ctx.arc(x + dx, y - 14, 6, 0.25, Math.PI - 0.25);
      ctx.stroke();
    }
    text(ctx, "z", x + 30, y - 34, 20, "#c4b5fd");
    text(ctx, "Z", x + 44, y - 50, 26, "#c4b5fd");
  } else {
    circle(ctx, x - 11, y - 12, 4.6, "#2b1c3a");
    circle(ctx, x + 11, y - 12, 4.6, "#2b1c3a");
    circle(ctx, x - 9.5, y - 13.5, 1.6, "#ffffff");
    circle(ctx, x + 12.5, y - 13.5, 1.6, "#ffffff");
  }
  poly(ctx, [[x - 5, y - 2], [x + 5, y - 2], [x, y + 5]], "#f2a541");
  ellipse(ctx, x - 27, y + 6, 9, 19, "#75507c", 0.35);
  ellipse(ctx, x + 27, y + 6, 9, 19, "#75507c", -0.35);
}

function rocketModel(ctx, alt) {
  const x = 536;
  const y = 330;
  // A model rocket on the railing; one fin is missing when changed.
  ellipse(ctx, x, y, 17, 42, "#e9e4ff");
  poly(ctx, [[x - 17, y - 26], [x, y - 62], [x + 17, y - 26]], "#e63946");
  circle(ctx, x, y - 12, 9, "#7dd3fc");
  ctx.strokeStyle = "#57436e";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(x, y - 12, 9, 0, Math.PI * 2);
  ctx.stroke();
  poly(ctx, [[x - 14, y + 18], [x - 34, y + 48], [x - 10, y + 42]], "#e63946");
  if (!alt) poly(ctx, [[x + 14, y + 18], [x + 34, y + 48], [x + 10, y + 42]], "#e63946");
  roundRect(ctx, x - 17, y + 34, 34, 10, 4, "#c4b5fd");
  text(ctx, "L-1", x, y + 18, 12, "#57436e");
}

function plantPots(ctx, alt) {
  // Potted moonflowers; the blooms change colour.
  for (const x of [252, 292]) {
    poly(ctx, [[x - 17, 372], [x + 17, 372], [x + 12, 404], [x - 12, 404]], "#b55242");
    roundRect(ctx, x - 19, 364, 38, 11, 4, "#96402f");
    for (const [dx, dy] of [[-12, -22], [0, -32], [12, -22], [-6, -14], [7, -15]]) {
      ellipse(ctx, x + dx, 364 + dy, 9, 5.5, "#2f9e6e", dx * 0.05);
    }
    const bloom = alt ? "#ffd166" : "#ff8fab";
    for (const [dx, dy] of [[-11, -30], [9, -36], [0, -22]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, x + dx + Math.cos(a) * 6, 364 + dy + Math.sin(a) * 6, 5, bloom);
      }
      circle(ctx, x + dx, 364 + dy, 4, "#fff3d6");
    }
  }
}

export function paintObservatory(ctx, alt) {
  nightSky(ctx, alt);
  cityRoofs(ctx);
  dome(ctx, alt);
  terrace(ctx, alt);
  telescope(ctx, alt);
  chartTable(ctx, alt);
  owl(ctx, alt);
  rocketModel(ctx, alt);
  plantPots(ctx, alt);
  const rand = seeded(555);
  for (let i = 0; i < 18; i++) {
    circle(ctx, rand() * W, 408 + rand() * 22, 2.2, "rgba(196,181,253,0.5)");
  }
}
