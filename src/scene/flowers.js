import { Assets, Container, Rectangle, Sprite, Texture } from "pixi.js";

const SPRITE_SHEET_PATH = "public/assets/flowers/flower-sprites.png";

const SPRITE_WIDTH = 384;
const SPRITE_HEIGHT = 512;
const SPRITE_COLUMNS = 4;

export const FLOWER_TYPES = {
  rose: { frame: 0, size: 112 },
  peony: { frame: 1, size: 116 },
  daisy: { frame: 2, size: 108 },
  tulip: { frame: 3, size: 110 },
  lily: { frame: 4, size: 116 },
  anemone: { frame: 5, size: 108 },
  ranunculus: { frame: 6, size: 112 },
  lavender: { frame: 7, size: 104 },
  cornflower: { frame: 7, size: 108 },
};

let spriteTextures = [];
let loadingPromise = null;

export function loadFlowerSprites() {
  if (spriteTextures.length > 0) {
    return Promise.resolve();
  }

  if (!loadingPromise) {
    loadingPromise = Assets.load(SPRITE_SHEET_PATH)
      .then((sheet) => {
        spriteTextures = Object.values(FLOWER_TYPES).map((config) => {
          const column = config.frame % SPRITE_COLUMNS;
          const row = Math.floor(config.frame / SPRITE_COLUMNS);

          return new Texture({
            source: sheet.source,
            frame: new Rectangle(
              column * SPRITE_WIDTH,
              row * SPRITE_HEIGHT,
              SPRITE_WIDTH,
              SPRITE_HEIGHT,
            ),
          });
        });
      })
      .catch((error) => {
        loadingPromise = null;
        throw error;
      });
  }

  return loadingPromise;
}

export function createFlower({
  type = "rose",
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
} = {}) {
  const config = FLOWER_TYPES[type];

  if (!config) {
    throw new Error(`Unknown flower type: ${type}`);
  }

  if (spriteTextures.length === 0) {
    throw new Error(
      "Flower sprites are not loaded. Call loadFlowerSprites() before creating the bouquet.",
    );
  }

  const flower = new Container();
  const bloom = new Container();

  const sprite = new Sprite(spriteTextures[config.frame]);
  sprite.alpha = 1;
  sprite.tint = 0xffffff;

  sprite.anchor.set(0.5);
  sprite.scale.set(config.size / SPRITE_HEIGHT);

  bloom.addChild(sprite);
  flower.addChild(bloom);

  flower.position.set(x, y);
  flower.scale.set(scale);
  flower.rotation = rotation;

  return {
    container: flower,
    bloom,
    petals: [sprite],
    center: null,
    type,
    config,
  };
}
