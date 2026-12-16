// Level 2 — The Coral Post Office, under the sea.
// alt=true changes exactly the eight things listed in levels.js.
import {
  W, H, seeded, skyGradient, circle, ellipse, roundRect, poly, line,
  sparkle, flag, text,
} from "./paint-kit.js";

function water(ctx) {
  skyGradient(ctx, [[0, "#7dd3fc"], [0.35, "#38b6d3"], [1, "#12618c"]]);
  ctx.globalAlpha = 0.16;
  for (const x of [70, 190, 330, 470]) {
    poly(ctx, [[x, 0], [x + 54, 0], [x + 120, H], [x + 30, H]], "#ffffff");
  }
  ctx.globalAlpha = 1;
  const rand = seeded(90210);
  for (let i = 0; i < 34; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.5;
    circle(ctx, rand() * W, rand() * 330, 1.4 + rand() * 3.2, "#e0f7ff");
  }
  ctx.globalAlpha = 1;
  // Sandy floor with ripples.
  ctx.fillStyle = "#f2d492";
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.quadraticCurveTo(150, 352, 300, 370);
  ctx.quadraticCurveTo(450, 388, W, 366);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(190,150,80,0.55)";
  ctx.lineWidth = 3;
  for (const [x, y, w] of [[70, 404, 90], [250, 416, 110], [430, 402, 100], [150, 392, 70]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 9, x + w, y);
    ctx.stroke();
  }
}

function coralBranch(ctx, x, y, h, color, lean) {
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 8, y - h * 0.55, x + lean * 18, y - h);
  ctx.stroke();
  ctx.lineWidth = 8;
  for (const [f, dir] of [[0.45, -1], [0.68, 1], [0.86, -1]]) {
    const bx = x + lean * 18 * f;
    const by = y - h * f;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + dir * 18, by - 12, bx + dir * 26, by - 30);
    ctx.stroke();
    circle(ctx, bx + dir * 26, by - 30, 6, color);
  }
  circle(ctx, x + lean * 18, y - h, 7, color);
}

function seaweed(ctx, x, y, h, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - 16, y - h * 0.35, x + 16, y - h * 0.65, x - 4, y - h);
  ctx.stroke();
}

function shellHouse(ctx) {
  // Giant scallop shell that serves as the post office.
  ctx.fillStyle = "#ffb4a2";
  ctx.beginPath();
  ctx.moveTo(150, 372);
  ctx.quadraticCurveTo(96, 250, 168, 196);
  ctx.quadraticCurveTo(238, 146, 306, 200);
  ctx.quadraticCurveTo(366, 252, 322, 372);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(190,90,80,0.5)";
  ctx.lineWidth = 4;
  for (const x of [168, 205, 240, 275, 305]) {
    ctx.beginPath();
    ctx.moveTo(236, 372);
    ctx.quadraticCurveTo(x, 280, x + (x - 236) * 0.35, 196);
    ctx.stroke();
  }
  // Door, round window, and the POST sign.
  roundRect(ctx, 208, 292, 56, 80, 24, "#7c4a21");
  circle(ctx, 252, 334, 5, "#ffc857");
  circle(ctx, 236, 252, 24, "#bdeffb");
  ctx.strokeStyle = "#7c4a21";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(236, 252, 24, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 212, 252, 260, 252, "#7c4a21", 4);
  roundRect(ctx, 186, 158, 100, 34, 10, "#fff7e6");
  text(ctx, "POST", 236, 176, 24, "#c2410c");
  // Envelopes pinned beside the door.
  for (const [x, y, a] of [[176, 306, -0.12], [292, 300, 0.1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    roundRect(ctx, -19, -13, 38, 26, 3, "#ffffff");
    poly(ctx, [[-19, -13], [19, -13], [0, 4]], "#ffd9a0");
    ctx.restore();
  }
}

function mailbox(ctx, alt) {
  line(ctx, 352, 372, 352, 316, "#5b3a24", 9);
  roundRect(ctx, 322, 282, 62, 40, 16, "#e63946");
  roundRect(ctx, 322, 282, 18, 40, 9, "#c1121f");
  circle(ctx, 366, 302, 5, "#ffc857");
  // The little flag is up for collected mail, down once the post has gone.
  if (alt) {
    line(ctx, 378, 292, 378, 322, "#8d0801", 5);
    roundRect(ctx, 378, 312, 22, 13, 3, "#ffc857");
  } else {
    line(ctx, 378, 292, 378, 258, "#8d0801", 5);
    roundRect(ctx, 378, 246, 24, 14, 3, "#ffc857");
  }
}

function octopusPostman(ctx, alt) {
  const x = 468;
  // Tentacles curling along the sand, one holding a letter.
  ctx.strokeStyle = "#9d6bc9";
  ctx.lineCap = "round";
  for (const [dx, curl] of [[-44, -26], [-18, -34], [14, -34], [42, -24]]) {
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.55, 330);
    ctx.quadraticCurveTo(x + dx, 362, x + dx + curl * 0.4, 374);
    ctx.stroke();
  }
  ellipse(ctx, x, 282, 52, 58, "#b388d9");
  ellipse(ctx, x - 18, 258, 20, 14, "rgba(255,255,255,0.35)", -0.5);
  circle(ctx, x - 19, 286, 10, "#ffffff");
  circle(ctx, x + 19, 286, 10, "#ffffff");
  circle(ctx, x - 18, 288, 5, "#2b1c3a");
  circle(ctx, x + 20, 288, 5, "#2b1c3a");
  ctx.strokeStyle = "#5b3a7a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, 302, 13, 0.25, Math.PI - 0.25);
  ctx.stroke();
  circle(ctx, x - 34, 304, 8, "rgba(255,150,170,0.65)");
  circle(ctx, x + 34, 304, 8, "rgba(255,150,170,0.65)");
  // Postman's cap: navy in the original, scarlet in the changed picture.
  ctx.fillStyle = alt ? "#e63946" : "#1d4e89";
  ctx.beginPath();
  ctx.ellipse(x, 232, 42, 22, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  roundRect(ctx, x - 48, 228, 96, 11, 5, alt ? "#c1121f" : "#163a66");
  circle(ctx, x, 214, 8, "#ffc857");
  text(ctx, "✉", x, 216, 11, "#7c4a21");
  // Letter held out in a raised tentacle.
  ctx.strokeStyle = "#9d6bc9";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(x - 46, 300);
  ctx.quadraticCurveTo(x - 78, 286, x - 82, 254);
  ctx.stroke();
  ctx.save();
  ctx.translate(x - 86, 238);
  ctx.rotate(-0.16);
  roundRect(ctx, -27, -18, 54, 36, 4, "#ffffff");
  poly(ctx, [[-27, -18], [27, -18], [0, 6]], "#ffd9a0");
  circle(ctx, 18, -9, 6, "#ff8fab");
  ctx.restore();
}

function turtle(ctx, alt) {
  const x = 108;
  const y = 84;
  ellipse(ctx, x - 52, y + 16, 20, 9, "#57a773", 0.7);
  ellipse(ctx, x + 48, y + 20, 20, 9, "#57a773", -0.6);
  ellipse(ctx, x, y, 58, 36, "#2f7d5b");
  ellipse(ctx, x, y - 4, 46, 28, "#3f9d74");
  // Shell plates; the centre plate changes colour.
  const plates = [[-28, -8], [0, -14], [28, -8], [-16, 10], [16, 10]];
  plates.forEach(([dx, dy], i) => {
    const isCentre = i === 1;
    ellipse(ctx, x + dx, y + dy, 15, 11, isCentre && alt ? "#ffc857" : "#256b4c");
  });
  circle(ctx, x + 66, y - 6, 17, "#6fbf8f");
  circle(ctx, x + 72, y - 10, 3.4, "#17301f");
  ctx.strokeStyle = "#256b4c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 70, y - 1, 7, 0.2, Math.PI * 0.75);
  ctx.stroke();
  circle(ctx, x + 60, y + 3, 5, "rgba(255,150,170,0.7)");
}

function fish(ctx, x, y, scale, color, flip = false) {
  const dir = flip ? -1 : 1;
  ellipse(ctx, x, y, 17 * scale, 9.5 * scale, color);
  poly(ctx, [[x - dir * 14 * scale, y], [x - dir * 27 * scale, y - 10 * scale],
    [x - dir * 27 * scale, y + 10 * scale]], color);
  circle(ctx, x + dir * 9 * scale, y - 2 * scale, 2.4 * scale, "#12303f");
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2.4 * scale;
  ctx.beginPath();
  ctx.arc(x + dir * 2 * scale, y, 7 * scale, -1.1, 1.1);
  ctx.stroke();
}

function fishSchool(ctx, alt) {
  const school = [
    [300, 74, "#ffb703"], [348, 56, "#fb8500"], [392, 84, "#ffb703"],
    [440, 60, "#ffd166"], [486, 88, "#fb8500"], [528, 62, "#ffb703"],
    [330, 112, "#ffd166"], [420, 122, "#ffb703"],
  ];
  for (const [x, y, color] of school) fish(ctx, x, y, 0.92, color);
  // One extra little fish joins the school in the changed picture.
  if (alt) fish(ctx, 472, 128, 0.72, "#ff8fab");
}

function treasureChest(ctx, alt) {
  const x = 84;
  const y = 356;
  roundRect(ctx, x - 46, y - 8, 92, 46, 8, "#8a5a33");
  line(ctx, x - 46, y + 10, x + 46, y + 10, "#6b421f", 5);
  if (alt) {
    // Lid thrown open, gold and a pearl spilling out.
    ctx.save();
    ctx.translate(x - 46, y - 8);
    ctx.rotate(-0.85);
    roundRect(ctx, 0, -30, 92, 30, 12, "#a06a3a");
    ctx.restore();
    for (const [dx, dy, r] of [[-28, -14, 10], [-6, -20, 12], [16, -15, 10], [34, -10, 8]]) {
      circle(ctx, x + dx, y + dy, r, "#ffc857");
      circle(ctx, x + dx - 3, y + dy - 3, r * 0.35, "#ffe29a");
    }
    circle(ctx, x + 2, y - 34, 9, "#ffffff");
    sparkle(ctx, x + 2, y - 34, 15, "rgba(255,255,255,0.8)");
  } else {
    ctx.fillStyle = "#a06a3a";
    ctx.beginPath();
    ctx.ellipse(x, y - 8, 46, 26, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    roundRect(ctx, x - 46, y - 14, 92, 10, 4, "#7c4a21");
  }
  roundRect(ctx, x - 10, y - 16, 20, 26, 5, "#ffc857");
  circle(ctx, x, y - 4, 4.5, "#7c4a21");
}

function starfish(ctx, x, y, r, color) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 ? r * 0.48 : r;
    points.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
  }
  poly(ctx, points, color);
  circle(ctx, x, y, 4, "rgba(255,255,255,0.75)");
}

export function paintReef(ctx, alt) {
  water(ctx);
  fishSchool(ctx, alt);
  turtle(ctx, alt);
  // A big bubble drifts by the shell roof; a star hides inside it when changed.
  circle(ctx, 330, 168, 21, "rgba(224,247,255,0.35)");
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(330, 168, 21, 0, Math.PI * 2);
  ctx.stroke();
  ellipse(ctx, 322, 158, 7, 4, "rgba(255,255,255,0.9)", -0.7);
  if (alt) sparkle(ctx, 330, 170, 11, "#ffd166");
  shellHouse(ctx);
  mailbox(ctx, alt);
  octopusPostman(ctx, alt);
  // Coral garden: the tall pink coral grows an extra branch when changed.
  coralBranch(ctx, 36, 388, 118, "#ff8fab", 0.6);
  if (alt) coralBranch(ctx, 64, 390, 74, "#ffb3c6", 1);
  coralBranch(ctx, 548, 392, 96, "#ff9770", -0.7);
  coralBranch(ctx, 512, 396, 58, "#c77dff", -0.4);
  seaweed(ctx, 128, 396, 86, "#2a9d8f");
  seaweed(ctx, 158, 398, 60, "#57cc99");
  seaweed(ctx, 428, 398, 72, "#2a9d8f");
  treasureChest(ctx, alt);
  // Starfish on the sand changes colour.
  starfish(ctx, 268, 404, 21, alt ? "#c77dff" : "#ff9770");
  starfish(ctx, 540, 416, 14, "#ffd166");
  flag(ctx, 236, 128, 34, 22, "#ff6b6b");
  line(ctx, 236, 124, 236, 160, "#7c4a21", 4);
}
