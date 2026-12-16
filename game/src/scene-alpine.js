// Level 3 — The Alpine Post Train, first snow of the year.
// alt=true changes exactly the eight things listed in levels.js.
import {
  W, H, seeded, skyGradient, circle, ellipse, roundRect, poly, line,
  cloud, pineTree, flag, windowGlow, text, sparkle,
} from "./paint-kit.js";

function mountains(ctx) {
  skyGradient(ctx, [[0, "#aee3ff"], [0.6, "#dff4ff"], [1, "#fff4e0"]]);
  circle(ctx, 76, 62, 34, "rgba(255,214,110,0.4)");
  circle(ctx, 76, 62, 25, "#ffd166");
  cloud(ctx, 238, 58, 0.9, "rgba(255,255,255,0.92)");
  cloud(ctx, 452, 44, 0.75, "rgba(255,255,255,0.9)");
  const peaks = [
    [[-30, 300], [120, 92], [268, 300]], [[150, 300], [316, 70], [470, 300]],
    [[356, 300], [492, 118], [620, 300]],
  ];
  const shades = ["#8fb6d9", "#7aa7cf", "#93bddd"];
  peaks.forEach((peak, i) => {
    poly(ctx, peak, shades[i]);
    const [apexX, apexY] = peak[1];
    poly(ctx, [[apexX - 34, apexY + 52], [apexX, apexY], [apexX + 34, apexY + 52],
      [apexX + 14, apexY + 40], [apexX, apexY + 54], [apexX - 15, apexY + 40]], "#ffffff");
  });
  // Snowy meadow and the track bed.
  ctx.fillStyle = "#f7fbff";
  ctx.fillRect(0, 296, W, H - 296);
  const rand = seeded(1357);
  for (let i = 0; i < 40; i++) {
    sparkle(ctx, rand() * W, 306 + rand() * 118, 3.4, "rgba(160,205,240,0.75)");
  }
}

function cabin(ctx, alt) {
  const x = 428;
  const y = 238;
  roundRect(ctx, x, y, 104, 66, 6, "#8a5a33");
  for (let i = 1; i < 4; i++) line(ctx, x, y + i * 16, x + 104, y + i * 16, "#6b421f", 3);
  poly(ctx, [[x - 12, y + 4], [x + 52, y - 42], [x + 116, y + 4]], "#7c3f2c");
  poly(ctx, [[x - 12, y + 4], [x + 52, y - 42], [x + 116, y + 4],
    [x + 96, y + 4], [x + 52, y - 28], [x + 8, y + 4]], "#ffffff");
  roundRect(ctx, x + 70, y - 46, 16, 34, 3, "#9a6a4a");
  // Chimney smoke curls up only in the original.
  if (!alt) {
    for (const [dx, dy, r] of [[78, -58, 9], [88, -74, 12], [102, -92, 15]]) {
      circle(ctx, x + dx, y + dy, r, "rgba(255,255,255,0.88)");
    }
  }
  windowGlow(ctx, x + 14, y + 16, 26, 30, true);
  roundRect(ctx, x + 58, y + 22, 30, 44, 5, "#5b3a24");
  circle(ctx, x + 82, y + 45, 3.4, "#ffc857");
  flag(ctx, x + 52, y - 44, 30, 18, "#e63946");
  line(ctx, x + 52, y - 46, x + 52, y - 22, "#5b3a24", 3.5);
}

function station(ctx, alt) {
  roundRect(ctx, 18, 196, 150, 108, 7, "#f2d492");
  poly(ctx, [[6, 200], [93, 148], [180, 200]], "#b55242");
  poly(ctx, [[6, 200], [93, 148], [180, 200], [158, 200], [93, 162], [28, 200]], "#ffffff");
  roundRect(ctx, 38, 214, 110, 28, 8, "#fff7e6");
  text(ctx, "ALPEN POST", 93, 229, 16, "#7c2d12");
  windowGlow(ctx, 34, 256, 28, 34, true);
  roundRect(ctx, 84, 252, 38, 52, 6, "#7c4a21");
  circle(ctx, 114, 279, 3.6, "#ffc857");
  // Station clock: five to twelve in the original, twenty past when changed.
  circle(ctx, 142, 272, 19, "#ffffff");
  ctx.strokeStyle = "#5b3a24";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(142, 272, 19, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    line(ctx, 142 + Math.cos(a) * 14, 272 + Math.sin(a) * 14,
      142 + Math.cos(a) * 17, 272 + Math.sin(a) * 17, "#5b3a24", 2.5);
  }
  if (alt) {
    line(ctx, 142, 272, 142, 261, "#2b1c10", 3.5);
    line(ctx, 142, 272, 153, 278, "#2b1c10", 3);
  } else {
    line(ctx, 142, 272, 136, 260, "#2b1c10", 3.5);
    line(ctx, 142, 272, 142, 258, "#2b1c10", 3);
  }
  circle(ctx, 142, 272, 3, "#c1121f");
}

function wheel(ctx, x, y, r) {
  circle(ctx, x, y, r, "#333a45");
  circle(ctx, x, y, r * 0.55, "#8d99ae");
  circle(ctx, x, y, r * 0.22, "#ffc857");
}

function train(ctx, alt) {
  const baseY = 330;
  // Steam puffs above the chimney; the top puff is heart-shaped when changed.
  const puffs = [[196, 196, 15], [182, 172, 19], [162, 146, 24]];
  puffs.forEach(([x, y, r], i) => {
    if (alt && i === 2) {
      circle(ctx, x - 11, y - 4, 14, "rgba(255,214,224,0.97)");
      circle(ctx, x + 11, y - 4, 14, "rgba(255,214,224,0.97)");
      poly(ctx, [[x - 23, y], [x + 23, y], [x, y + 30]], "rgba(255,214,224,0.97)");
    } else {
      circle(ctx, x, y, r, "rgba(255,255,255,0.92)");
      circle(ctx, x + r * 0.6, y + 4, r * 0.7, "rgba(255,255,255,0.92)");
    }
  });
  // Locomotive.
  roundRect(ctx, 176, 258, 118, 52, 12, "#2a9d8f");
  roundRect(ctx, 176, 258, 118, 16, 8, "#1f7a6e");
  roundRect(ctx, 262, 222, 52, 88, 9, "#21867a");
  roundRect(ctx, 272, 234, 32, 30, 6, "#bdeffb");
  circle(ctx, 288, 252, 9, "#ffd9a0");
  poly(ctx, [[278, 244], [298, 244], [288, 232]], "#e63946");
  roundRect(ctx, 188, 218, 22, 44, 5, "#333a45");
  roundRect(ctx, 182, 210, 34, 14, 5, "#22262e");
  circle(ctx, 182, 284, 13, "#ffc857");
  circle(ctx, 182, 284, 7, "#fff3d6");
  poly(ctx, [[168, baseY], [196, 296], [196, baseY]], "#e63946");
  roundRect(ctx, 176, 306, 138, 12, 5, "#c1121f");
  wheel(ctx, 214, baseY + 8, 19);
  wheel(ctx, 272, baseY + 8, 19);
  wheel(ctx, 316, baseY + 12, 14);
  // Mail carriage with parcels; a cat rides in the middle window when changed.
  roundRect(ctx, 330, 240, 150, 70, 10, "#e76f51");
  roundRect(ctx, 330, 240, 150, 15, 7, "#c7512f");
  text(ctx, "POST", 405, 248, 13, "#fff7e6");
  [344, 390, 436].forEach((x, i) => {
    roundRect(ctx, x, 264, 34, 34, 7, "#bdeffb");
    if (alt && i === 1) {
      circle(ctx, x + 17, 286, 11, "#f49d37");
      poly(ctx, [[x + 8, 280], [x + 10, 269], [x + 16, 278]], "#f49d37");
      poly(ctx, [[x + 26, 280], [x + 24, 269], [x + 18, 278]], "#f49d37");
      circle(ctx, x + 13, 285, 2, "#2b1c10");
      circle(ctx, x + 21, 285, 2, "#2b1c10");
    } else if (i !== 1) {
      roundRect(ctx, x + 6, 278, 22, 16, 3, i ? "#f2d492" : "#cdb4db");
      line(ctx, x + 17, 278, x + 17, 294, "#8a5a33", 3);
    } else {
      roundRect(ctx, x + 5, 274, 24, 20, 3, "#f2d492");
      line(ctx, x + 17, 274, x + 17, 294, "#8a5a33", 3);
      line(ctx, x + 5, 284, x + 29, 284, "#8a5a33", 3);
    }
  });
  roundRect(ctx, 330, 306, 150, 12, 5, "#9c3d1e");
  wheel(ctx, 360, baseY + 12, 14);
  wheel(ctx, 448, baseY + 12, 14);
  // Rails and sleepers.
  line(ctx, 0, baseY + 24, W, baseY + 24, "#6b7280", 4);
  line(ctx, 0, baseY + 34, W, baseY + 34, "#6b7280", 4);
  for (let x = 8; x < W; x += 34) line(ctx, x, baseY + 20, x - 6, baseY + 38, "#8a5a33", 6);
}

function signal(ctx, alt) {
  line(ctx, 508, 356, 508, 262, "#4b5563", 7);
  roundRect(ctx, 492, 218, 32, 52, 9, "#22262e");
  circle(ctx, 508, 234, 9, alt ? "#5a2b2b" : "#ff5252");
  circle(ctx, 508, 256, 9, alt ? "#3ddc84" : "#274435");
  if (!alt) circle(ctx, 508, 234, 15, "rgba(255,82,82,0.3)");
  if (alt) circle(ctx, 508, 256, 15, "rgba(61,220,132,0.3)");
}

function platformProps(ctx, alt) {
  // Suitcase waiting on the platform changes colour.
  roundRect(ctx, 96, 372, 58, 42, 9, alt ? "#7b2cbf" : "#e63946");
  line(ctx, 96, 393, 154, 393, "rgba(0,0,0,0.3)", 5);
  roundRect(ctx, 114, 358, 22, 16, 6, "rgba(0,0,0,0)");
  ctx.strokeStyle = "#5b3a24";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(114, 358, 22, 16, 6);
  ctx.stroke();
  roundRect(ctx, 104, 380, 16, 11, 2, "#fff3d6");
  roundRect(ctx, 130, 398, 15, 10, 2, "#bdeffb");
  // Parcels and a sled.
  roundRect(ctx, 168, 386, 42, 30, 4, "#d9a05b");
  line(ctx, 189, 386, 189, 416, "#8a5a33", 4);
  line(ctx, 168, 401, 210, 401, "#8a5a33", 4);
  roundRect(ctx, 222, 398, 34, 20, 4, "#cdb4db");
  line(ctx, 239, 398, 239, 418, "#7b5ea7", 4);
}

function snowman(ctx, alt) {
  const x = 548;
  ellipse(ctx, x, 404, 30, 24, "#ffffff");
  ellipse(ctx, x, 364, 22, 20, "#ffffff");
  circle(ctx, x, 330, 16, "#ffffff");
  circle(ctx, x - 6, 326, 2.6, "#2b1c10");
  circle(ctx, x + 6, 326, 2.6, "#2b1c10");
  poly(ctx, [[x, 330], [x + 22, 334], [x, 338]], "#f4842c");
  // Scarf: teal in the original, scarlet in the changed picture.
  const scarf = alt ? "#e63946" : "#2a9d8f";
  roundRect(ctx, x - 17, 342, 34, 11, 5, scarf);
  roundRect(ctx, x + 6, 350, 11, 26, 5, scarf);
  line(ctx, x + 6, 368, x + 17, 368, "rgba(255,255,255,0.7)", 3);
  circle(ctx, x, 366, 3.4, "#333a45");
  circle(ctx, x, 380, 3.4, "#333a45");
  line(ctx, x - 20, 362, x - 44, 344, "#7c4a21", 5);
  line(ctx, x + 20, 362, x + 42, 348, "#7c4a21", 5);
  roundRect(ctx, x - 15, 306, 30, 8, 4, "#333a45");
  roundRect(ctx, x - 10, 286, 20, 22, 4, "#333a45");
  roundRect(ctx, x - 10, 300, 20, 7, 3, "#e63946");
}

function decoratedPine(ctx, alt) {
  pineTree(ctx, 44, 430, 128, "#1d6a4f");
  // Baubles appear on the big pine only in the changed picture.
  if (alt) {
    const baubles = [[44, 330, "#ff5252"], [30, 356, "#ffc857"], [58, 358, "#5eead4"],
      [36, 384, "#c4b5fd"], [54, 388, "#ff9f68"], [44, 406, "#ffd166"]];
    for (const [x, y, color] of baubles) {
      circle(ctx, x, y, 6, color);
      circle(ctx, x - 2, y - 2, 2, "rgba(255,255,255,0.85)");
    }
    sparkle(ctx, 44, 306, 11, "#ffd166");
  }
}

export function paintAlpine(ctx, alt) {
  mountains(ctx);
  cabin(ctx, alt);
  pineTree(ctx, 392, 322, 86, "#256b4c");
  pineTree(ctx, 196, 318, 64, "#1d6a4f");
  station(ctx, alt);
  train(ctx, alt);
  signal(ctx, alt);
  platformProps(ctx, alt);
  snowman(ctx, alt);
  decoratedPine(ctx, alt);
}
