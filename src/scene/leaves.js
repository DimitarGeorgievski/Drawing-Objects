import { Assets, Container, Rectangle, Sprite, Texture } from "pixi.js";

const LEAF_SHEET_PATH = "/assets/flowers/stems-sprites.png";

const LEAF_VARIANTS = [
  { x: 970, y: 35, width: 185, height: 220 },
  { x: 1170, y: 45, width: 190, height: 195 },
  { x: 1360, y: 35, width: 165, height: 185 },
  { x: 995, y: 260, width: 180, height: 185 },
  { x: 1185, y: 200, width: 175, height: 175 },
  { x: 1360, y: 195, width: 165, height: 145 },
  { x: 1190, y: 370, width: 175, height: 210 },
  { x: 1360, y: 310, width: 160, height: 145 },
  { x: 975, y: 610, width: 205, height: 145 },
];

let leafTextures = null;

export async function loadLeafSprites() {
  if (leafTextures) return leafTextures;

  const sheet = await Assets.load(LEAF_SHEET_PATH);

  leafTextures = LEAF_VARIANTS.map(
    ({ x, y, width, height }) =>
      new Texture({
        source: sheet.source,
        frame: new Rectangle(x, y, width, height),
      }),
  );

  return leafTextures;
}

function getLeafTexture(index) {
  if (!leafTextures) {
    throw new Error(
      "Leaf sprites are not loaded. Call loadLeafSprites() before creating the bouquet.",
    );
  }

  return leafTextures[index % leafTextures.length];
}

export function createLeaf({
  x = 0,
  y = 0,
  width = 30,
  height = 58,
  rotation = 0,
  scale = 1,
  side = 1,
  variant = 0,
} = {}) {
  const container = new Container();
  const leaf = new Sprite(getLeafTexture(variant));

  leaf.anchor.set(0.5);
  leaf.width = height;
  leaf.height = width;
  leaf.rotation = -Math.PI / 2;
  leaf.scale.x *= side;

  container.addChild(leaf);

  container.x = x;
  container.y = y;
  container.rotation = rotation;
  container.scale.set(scale);

  return {
    container,
    leaf,
    width,
    height,
    side,
    variant,
  };
}

export function createLeafPair({
  x = 0,
  y = 0,
  size = 1,
  spread = 32,
  rotation = 0,
  variant = 0,
} = {}) {
  const container = new Container();

  const left = createLeaf({
    x: -spread / 2,
    y: 0,
    width: 28,
    height: 52,
    rotation: rotation - 0.55,
    scale: size,
    side: -1,
    variant,
  });

  const right = createLeaf({
    x: spread / 2,
    y: 0,
    width: 32,
    height: 58,
    rotation: rotation + 0.55,
    scale: size,
    side: 1,
    variant: variant + 1,
  });

  container.addChild(left.container, right.container);

  container.x = x;
  container.y = y;

  return {
    container,
    leaves: [left, right],
  };
}
