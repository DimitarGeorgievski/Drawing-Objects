import { Container, Graphics } from "pixi.js";
import { createFlower } from "./flowers.js";
import { createStem } from "./stems.js";
import { createLeafPair } from "./leaves.js";

const TIE_Y = 105;

const FLOWER_LAYOUT = [
  { type: "rose", x: -100, y: -130, scale: 1.25, rotation: -0.12 },
  { type: "peony", x: 35, y: -200, scale: 1.35, rotation: 0.08 },
  { type: "daisy", x: 108, y: -165, scale: 1.15, rotation: 0.18 },
  { type: "tulip", x: -52, y: -112, scale: 1.12, rotation: -0.1 },
  { type: "lily", x: 62, y: -105, scale: 1.1, rotation: 0.12 },
  { type: "rose", x: 155, y: -92, scale: 0.95, rotation: 0.2 },
  { type: "lavender", x: -100, y: -45, scale: 0.9, rotation: -0.2 },
];

function createWrapping() {
  const wrapping = new Container();

  const backPaper = new Graphics();

  backPaper
    .poly([
      -160, -45, -125, 35, -75, 110, 0, 195, 75, 110, 125, 35, 160, -45, 65, 5,
      0, 35, -65, 5,
    ])
    .fill("#75465c");

  const mainPaper = new Graphics();

  mainPaper
    .poly([
      -148, -42, -115, 35, -65, 105, 0, 180, 65, 105, 115, 35, 148, -42, 62, 12,
      0, 42, -62, 12,
    ])
    .fill("#dca6b6");

  const leftFold = new Graphics();

  leftFold
    .poly([-148, -42, -115, 35, -65, 105, -5, 165, -48, 52, -78, 4])
    .fill("#f2cbd0");

  const rightFold = new Graphics();

  rightFold
    .poly([148, -42, 115, 35, 65, 105, 5, 165, 48, 52, 78, 4])
    .fill("#bd8098");

  const centerFold = new Graphics();

  centerFold.poly([-48, 52, 0, 180, 48, 52, 0, 72]).fill("#e9bac6");

  const paperHighlight = new Graphics();

  paperHighlight
    .poly([-130, -20, -103, 37, -62, 92, -40, 112, -70, 38])
    .fill({ color: "#ffe0dc", alpha: 0.55 });

  wrapping.addChild(
    backPaper,
    mainPaper,
    leftFold,
    rightFold,
    centerFold,
    paperHighlight,
  );

  wrapping.y = TIE_Y -20;
  wrapping.x = 42 

  return wrapping;
}

function createRibbon() {
  const ribbon = new Container();

  const leftTail = new Graphics();

  leftTail
    .poly([-9, 5, -45, 35, -67, 82, -76, 110, -35, 92, -10, 48])
    .fill("#a52e60");

  const rightTail = new Graphics();

  rightTail
    .poly([9, 5, 45, 35, 67, 82, 76, 110, 35, 92, 10, 48])
    .fill("#c13e70");

  const leftTailHighlight = new Graphics();

  leftTailHighlight
    .poly([-25, 35, -48, 73, -58, 91, -37, 83, -18, 47])
    .fill("#e66c95");

  const rightTailHighlight = new Graphics();

  rightTailHighlight
    .poly([25, 35, 48, 73, 58, 91, 37, 83, 18, 47])
    .fill("#e66c95");

  const leftLoop = new Graphics();

  leftLoop
    .poly([-7, 0, -32, -25, -65, -33, -78, -19, -65, 1, -39, 14, -12, 12])
    .fill("#ed83a7");

  const rightLoop = new Graphics();

  rightLoop
    .poly([7, 0, 32, -25, 65, -33, 78, -19, 65, 1, 39, 14, 12, 12])
    .fill("#d95787");

  const leftLoopHighlight = new Graphics();

  leftLoopHighlight
    .poly([-25, -20, -54, -28, -66, -18, -42, -8, -17, 5])
    .fill("#ffb0c5");

  const rightLoopHighlight = new Graphics();

  rightLoopHighlight
    .poly([25, -20, 54, -28, 66, -18, 42, -8, 17, 5])
    .fill("#f58bad");

  const knot = new Graphics();

  knot.rect(-13, -11, 26, 23).fill("#a82f65");

  knot.rect(-9, -9, 18, 17).fill("#f5a0bb");

  knot.rect(-5, -7, 5, 5).fill("#ffd0da");

  ribbon.addChild(
    leftTail,
    rightTail,
    leftTailHighlight,
    rightTailHighlight,
    leftLoop,
    rightLoop,
    leftLoopHighlight,
    rightLoopHighlight,
    knot,
  );

  ribbon.x = 40;
  ribbon.y = TIE_Y + 10;

  return ribbon;
}

function createBouquetStems(stemLayer, leafLayer) {
  const stems = [];
  const leaves = [];

  for (const item of FLOWER_LAYOUT) {
    const stemStartY = item.y + 18;
    const stemLength = TIE_Y - stemStartY;
    const curve = -item.x;

    const stem = createStem({
      x: item.x,
      y: stemStartY,
      length: stemLength,
      thickness: 5,
      curve,
      segments: 24,
    });

    stemLayer.addChild(stem.container);
    stems.push(stem);

    const leafPositions = [0.28, 0.48, 0.68, 0.84];

    for (let index = 0; index < leafPositions.length; index += 1) {
      const progress = leafPositions[index];

      const leafX = item.x + curve * progress * progress;

      const leafY = stemStartY + stemLength * progress;

      const side = index % 2 === 0 ? -1 : 1;

      const leafPair = createLeafPair({
        x: leafX,
        y: leafY,
        size: 0.7 + progress * 0.25,
        spread: 32 + progress * 15,
        rotation: side * 0.35,
      });

      leafLayer.addChild(leafPair.container);
      leaves.push(leafPair);
    }
  }

  return { stems, leaves };
}

export function createBouquet() {
  const container = new Container();

  const stemLayer = new Container();
  const leafLayer = new Container();
  const flowerLayer = new Container();
  const wrappingLayer = new Container();
  const ribbonLayer = new Container();

  container.addChild(
    stemLayer,
    leafLayer,
    wrappingLayer,
    flowerLayer,
    ribbonLayer,
  );

  const { stems, leaves } = createBouquetStems(stemLayer, leafLayer);

  const flowers = FLOWER_LAYOUT.map((item) => {
    const flower = createFlower(item);

    flowerLayer.addChild(flower.container);

    return flower;
  });

  const wrapping = createWrapping();
  wrappingLayer.addChild(wrapping);

  const ribbon = createRibbon();
  ribbonLayer.addChild(ribbon);

  return {
    container,
    flowers,
    stems,
    leaves,
    wrapping,
    ribbon,
    tieY: TIE_Y,
    layout: FLOWER_LAYOUT,
    layers: {
      stemLayer,
      leafLayer,
      flowerLayer,
      wrappingLayer,
      ribbonLayer,
    },
  };
}
