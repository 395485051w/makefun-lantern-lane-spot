// Level 1 — Lantern Lane Night Market.
// alt=true changes exactly the seven things listed in levels.js.
import {
  W, H, seeded, skyGradient, circle, ellipse, roundRect, poly, line,
  starField, sparkle, lantern, windowGlow, text,
} from "./paint-kit.js";

function buildings(ctx, alt) {
  const blocks = [
    [0, 92, 96, 250, "#33234d"], [92, 128, 84, 214, "#3d2a57"],
    [404, 118, 82, 224, "#382650"], [482, 84, 98, 258, "#2e2047"],
  ];
  for (const [x, y, w, h, color] of blocks) {
    roundRect(ctx, x, y, w, h, 6, color);
    poly(ctx, [[x - 4, y + 4], [x + w / 2, y - 26], [x + w + 4, y + 4]], "#241736");
  }
  // Lit windows; one upper-left window goes dark in the changed picture.
  windowGlow(ctx, 58, 108, 24, 30, !alt);
  windowGlow(ctx, 18, 158, 24, 30, true);
  windowGlow(ctx, 112, 152, 22, 28, true);
  windowGlow(ctx, 132, 204, 22, 28, false);
  windowGlow(ctx, 428, 146, 22, 28, true);
  windowGlow(ctx, 512, 128, 24, 30, true);
  windowGlow(ctx, 522, 184, 24, 30, false);
}

function moon(ctx, alt) {
  circle(ctx, 502, 56, 30, "rgba(255,232,170,0.25)");
  circle(ctx, 502, 56, 24, "#ffe9b0");
  if (alt) {
    circle(ctx, 494, 48, 5, "#ecd28f");
    circle(ctx, 510, 64, 4, "#ecd28f");
    circle(ctx, 504, 52, 3, "#ecd28f");
  } else {
    circle(ctx, 517, 48, 21, "#2a1c47");
  }
}

function lanternStrings(ctx, alt) {
  const rows = [
    { y: 64, sag: 34, xs: [52, 132, 212, 292, 372, 448] },
    { y: 128, sag: 26, xs: [96, 188, 290, 392, 484] },
  ];
  const colors = ["#ff6b6b", "#ffc857", "#5eead4", "#ff9f68", "#c4b5fd", "#ffd166"];
  rows.forEach((row, rowIndex) => {
    ctx.strokeStyle = "rgba(20,12,34,0.9)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6, row.y - 18);
    ctx.quadraticCurveTo(W / 2, row.y + row.sag * 2, W + 6, row.y - 18);
    ctx.stroke();
    row.xs.forEach((x, i) => {
      const t = x / W;
      const y = row.y - 18 + Math.sin(t * Math.PI) * row.sag + 22;
      line(ctx, x, y - 20, x, y - 12, "#1c1230", 2.5);
      // The big centre lantern of the lower string changes colour.
      const isCentre = rowIndex === 1 && i === 2;
      const color = isCentre ? (alt ? "#2dd4bf" : "#ff5252") : colors[(i + rowIndex * 2) % colors.length];
      lantern(ctx, x, y, isCentre ? 21 : 16, color);
    });
  });
}

function stall(ctx, x, awningA, awningB, sign) {
  roundRect(ctx, x, 252, 168, 104, 8, "#5b3a24");
  roundRect(ctx, x + 8, 262, 152, 58, 6, "#7a4b2a");
  for (let i = 0; i < 6; i++) {
    const sx = x - 8 + i * 31;
    poly(ctx, [[sx, 252], [sx + 31, 252], [sx + 24, 216], [sx + 7, 216]],
      i % 2 ? awningA : awningB);
  }
  line(ctx, x + 8, 252, x + 8, 356, "#3c2415", 7);
  line(ctx, x + 160, 252, x + 160, 356, "#3c2415", 7);
  roundRect(ctx, x + 48, 226, 72, 30, 8, "#fff3d6");
  text(ctx, sign, x + 84, 242, 19, "#7c2d12");
}

function goods(ctx, alt) {
  // Jars and bottles on the left counter.
  const jarColors = ["#5eead4", "#ffc857", "#ff9f68", "#c4b5fd", "#7dd3fc"];
  jarColors.forEach((color, i) => {
    const x = 52 + i * 30;
    roundRect(ctx, x, 292 - (i % 2) * 8, 20, 30 + (i % 2) * 8, 6, color);
    roundRect(ctx, x + 4, 286 - (i % 2) * 8, 12, 8, 3, "#3c2415");
  });
  // Bread and pies on the right counter.
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 408 + i * 38, 306, 17, 11, "#e8a558");
    line(ctx, 400 + i * 38, 300, 414 + i * 38, 296, "#b96f2e", 3);
  }
  // Crate of apples in front of the left stall: two apples vanish.
  roundRect(ctx, 178, 356, 86, 42, 6, "#8a5a33");
  line(ctx, 178, 370, 264, 370, "#6b421f", 4);
  line(ctx, 178, 384, 264, 384, "#6b421f", 4);
  const apples = alt
    ? [[196, 352], [222, 348], [248, 352]]
    : [[192, 354], [212, 346], [232, 354], [250, 346], [222, 358]];
  for (const [x, y] of apples) {
    circle(ctx, x, y, 11, "#e63946");
    ellipse(ctx, x + 5, y - 11, 6, 3.4, "#57cc99", -0.6);
    line(ctx, x, y - 9, x + 2, y - 14, "#5b3a24", 2.5);
  }
  // Pumpkins by the right stall.
  for (const [x, r] of [[356, 20], [392, 15]]) {
    ellipse(ctx, x, 382, r, r * 0.82, "#f4842c");
    ellipse(ctx, x, 382, r * 0.55, r * 0.82, "#e06f1d");
    roundRect(ctx, x - 3, 382 - r * 0.95, 6, 9, 2, "#386641");
  }
}

function cat(ctx, alt) {
  roundRect(ctx, 438, 356, 76, 44, 6, "#6b4a8f");
  line(ctx, 438, 371, 514, 371, "#523a70", 4);
  line(ctx, 438, 386, 514, 386, "#523a70", 4);
  if (alt) {
    // Only the cat's paw prints remain on the crate.
    for (const [x, y] of [[458, 350], [482, 344], [502, 351]]) {
      ellipse(ctx, x, y, 6, 4.6, "rgba(255,240,214,0.75)");
      circle(ctx, x - 6, y - 5, 2.4, "rgba(255,240,214,0.75)");
      circle(ctx, x, y - 7, 2.4, "rgba(255,240,214,0.75)");
      circle(ctx, x + 6, y - 5, 2.4, "rgba(255,240,214,0.75)");
    }
    return;
  }
  // Orange cat sitting on the crate, tail curled round its feet.
  ellipse(ctx, 476, 330, 25, 27, "#f49d37");
  circle(ctx, 476, 298, 19, "#f6a83f");
  poly(ctx, [[461, 288], [464, 270], [475, 283]], "#f49d37");
  poly(ctx, [[491, 288], [488, 270], [477, 283]], "#f49d37");
  poly(ctx, [[464, 285], [466, 275], [472, 283]], "#ffb4a2");
  poly(ctx, [[488, 285], [486, 275], [480, 283]], "#ffb4a2");
  circle(ctx, 469, 297, 2.8, "#2b1c10");
  circle(ctx, 483, 297, 2.8, "#2b1c10");
  poly(ctx, [[473, 303], [479, 303], [476, 307]], "#d96c6c");
  ctx.strokeStyle = "#e07f24";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(476, 344, 27, 0.25, Math.PI - 0.4);
  ctx.stroke();
  line(ctx, 458, 322, 494, 322, "#e07f24", 5);
  line(ctx, 456, 336, 496, 336, "#e07f24", 5);
}

function ground(ctx) {
  ctx.fillStyle = "#2c1d42";
  ctx.fillRect(0, 356, W, H - 356);
  const rand = seeded(7101);
  for (let i = 0; i < 46; i++) {
    const x = rand() * W;
    const y = 364 + rand() * 62;
    ellipse(ctx, x, y, 13 + rand() * 15, 4.5 + rand() * 3, "rgba(255,214,150,0.13)");
  }
  line(ctx, 0, 356, W, 356, "#4a3370", 3);
}

export function paintMarket(ctx, alt) {
  skyGradient(ctx, [[0, "#241640"], [0.55, "#3b2360"], [1, "#5b2a52"]]);
  starField(ctx, 4242, 70, 190);
  sparkle(ctx, 96, 52, 9, "#ffe9b0");
  sparkle(ctx, 356, 38, 7, "#c4b5fd");
  moon(ctx, alt);
  buildings(ctx, alt);
  lanternStrings(ctx, alt);
  ground(ctx);
  // Left awning stripes swap cream for gold; the right sign changes its word.
  stall(ctx, 28, "#e63946", alt ? "#ffc857" : "#fff3d6", "SPICE");
  stall(ctx, 384, "#2a9d8f", "#e9f5ec", alt ? "PIES" : "TEA");
  goods(ctx, alt);
  cat(ctx, alt);
  lantern(ctx, 322, 300, 15, "#ffd166");
  line(ctx, 322, 210, 322, 282, "#1c1230", 2.5);
}
