import { Assets, Container, Rectangle, Sprite, Texture } from "pixi.js";

const STEM_SHEET_PATH = "/public/assets/flowers/stems-sprites.png";

const STEM_VARIANTS = [
  { x: 59, y: 50, width: 158, height: 675 },
  { x: 223, y: 50, width: 139, height: 675 },
  { x: 357, y: 54, width: 146, height: 671 },
  { x: 525, y: 50, width: 99, height: 675 },
  { x: 631, y: 50, width: 169, height: 675 },
  { x: 768, y: 47, width: 278, height: 678 },
];

let stemSheet = null;

export async function loadStemSprites() {
  if (stemSheet) return stemSheet;

  stemSheet = await Assets.load(STEM_SHEET_PATH);

  return stemSheet;
}

function getStemVariant(curve) {
  if (curve < -20) return STEM_VARIANTS[0];
  if (curve < -5) return STEM_VARIANTS[1];
  if (curve <= 5) return STEM_VARIANTS[2];
  if (curve <= 20) return STEM_VARIANTS[3];
  if (curve <= 40) return STEM_VARIANTS[4];

  return STEM_VARIANTS[5];
}

function createStemSegments({ source, variant, length, thickness, segments }) {
  const stemSegments = [];
  const segmentLength = variant.height / segments;
  const scale = length / variant.height;
  const horizontalScale = scale * Math.max(0.8, Math.min(1.2, thickness / 5));

  for (let i = 0; i < segments; i += 1) {
    const frameY = variant.y + i * segmentLength;
    const frameHeight = Math.min(
      Math.ceil(segmentLength) + 1,
      variant.y + variant.height - frameY,
    );

    const texture = new Texture({
      source,
      frame: new Rectangle(variant.x, frameY, variant.width, frameHeight),
    });

    const sprite = new Sprite(texture);

    sprite.x = 0;
    sprite.y = i * segmentLength * scale;
    sprite.scale.set(horizontalScale, scale);

    stemSegments.push(sprite);
  }

  return stemSegments;
}

export function createStem({
  x = 0,
  y = 0,
  length = 180,
  thickness = 5,
  curve = 0,
  segments = 12,
} = {}) {
  if (!stemSheet) {
    throw new Error(
      "Stem sprites are not loaded. Call loadStemSprites() before creating the bouquet.",
    );
  }

  const container = new Container();
  const variant = getStemVariant(curve);

  const stemSegments = createStemSegments({
    source: stemSheet.source,
    variant,
    length,
    thickness,
    segments,
  });

  stemSegments.forEach((segment) => {
    container.addChild(segment);
  });

  container.x = x;
  container.y = y;

  return {
    container,
    segments: stemSegments,
    length,
    thickness,
    curve,

    setGrowth(progress) {
      const normalizedProgress = Math.max(0, Math.min(1, progress));

      const visibleSegments = Math.ceil(segments * normalizedProgress);

      stemSegments.forEach((segment, index) => {
        segment.visible = index < visibleSegments;
      });
    },
  };
}
