// The four hunts, in order. Each difference is a circle in the shared
// 580x435 picture space: click inside it on either panel to mark it found.
// `label` is what the game announces when that difference is found.
import { paintMarket } from "./scene-market.js";
import { paintReef } from "./scene-reef.js";
import { paintAlpine } from "./scene-alpine.js";
import { paintObservatory } from "./scene-observatory.js";

export const LEVELS = [
  {
    name: "Lantern Lane Night Market",
    tagline: "Seven things changed while the lanterns were lit.",
    seconds: 120,
    hints: 3,
    paint: paintMarket,
    differences: [
      { x: 502, y: 56, r: 36, label: "The crescent moon is full now" },
      { x: 70, y: 123, r: 32, label: "An upstairs window went dark" },
      { x: 290, y: 158, r: 34, label: "The big centre lantern turned teal" },
      { x: 112, y: 234, r: 42, label: "The spice stall awning stripes turned gold" },
      { x: 468, y: 242, r: 40, label: "The tea stall sells pies now" },
      { x: 221, y: 352, r: 40, label: "Two apples are missing from the crate" },
      { x: 476, y: 318, r: 46, label: "The cat left only paw prints" },
    ],
  },
  {
    name: "The Coral Post Office",
    tagline: "Eight changes in the morning post, under the sea.",
    seconds: 110,
    hints: 3,
    paint: paintReef,
    differences: [
      { x: 108, y: 70, r: 36, label: "The turtle's centre shell plate turned gold" },
      { x: 472, y: 128, r: 32, label: "A little pink fish joined the school" },
      { x: 330, y: 168, r: 34, label: "A star is hiding inside the bubble" },
      { x: 390, y: 276, r: 44, label: "The mailbox flag went down" },
      { x: 468, y: 228, r: 44, label: "The postman's cap turned scarlet" },
      { x: 64, y: 344, r: 42, label: "The pink coral grew a new branch" },
      { x: 84, y: 332, r: 50, label: "The treasure chest burst open" },
      { x: 268, y: 404, r: 34, label: "The starfish turned purple" },
    ],
  },
  {
    name: "The Alpine Post Train",
    tagline: "Eight changes before the train leaves the snow.",
    seconds: 100,
    hints: 2,
    paint: paintAlpine,
    differences: [
      { x: 162, y: 146, r: 38, label: "The steam puff became a heart" },
      { x: 516, y: 164, r: 42, label: "The cabin chimney stopped smoking" },
      { x: 142, y: 272, r: 32, label: "The station clock jumped forward" },
      { x: 407, y: 282, r: 34, label: "A cat is riding in the mail carriage" },
      { x: 508, y: 245, r: 36, label: "The signal turned green" },
      { x: 125, y: 393, r: 40, label: "The suitcase turned purple" },
      { x: 548, y: 352, r: 34, label: "The snowman's scarf turned scarlet" },
      { x: 44, y: 362, r: 46, label: "Baubles appeared on the big pine" },
    ],
  },
  {
    name: "The Rooftop Observatory",
    tagline: "Ten changes after midnight. The final hunt.",
    seconds: 105,
    hints: 2,
    paint: paintObservatory,
    differences: [
      { x: 472, y: 74, r: 54, label: "The planet's ring tilted and turned gold" },
      { x: 134, y: 115, r: 34, label: "A constellation star drifted" },
      { x: 217, y: 218, r: 44, label: "The dome slit shuttered closed" },
      { x: 233, y: 146, r: 32, label: "The dome flag turned teal" },
      { x: 487, y: 202, r: 32, label: "A string-light lantern turned green" },
      { x: 427, y: 293, r: 34, label: "The telescope stripe turned teal" },
      { x: 400, y: 326, r: 34, label: "The chart's comet grew a tail" },
      { x: 96, y: 322, r: 42, label: "The owl fell fast asleep" },
      { x: 552, y: 368, r: 36, label: "The model rocket lost a fin" },
      { x: 272, y: 336, r: 46, label: "The moonflowers turned gold" },
    ],
  },
];

export const TOTAL_DIFFERENCES = LEVELS.reduce(
  (sum, level) => sum + level.differences.length, 0);
