import { gsap } from "gsap";

export function prepareFlowerBloom(flower) {
  const petals = flower.petals;

  const originalPositions = petals.map((petal) => ({
    x: petal.x,
    y: petal.y,
    rotation: petal.rotation,
    scaleX: petal.scale.x,
    scaleY: petal.scale.y,
  }));

  petals.forEach((petal) => {
    petal.scale.set(0.15);
    petal.alpha = 1;
  });

  if (flower.center) {
    flower.center.alpha = 0;
  }

  return {
    flower,
    petals,
    originalPositions,
  };
}

export function animateFlowerBloom(
  preparedFlower,
  { duration = 1.8, stagger = 0.045, ease = "back.out(1.7)" } = {},
) {
  const { flower, petals, originalPositions } = preparedFlower;

  const timeline = gsap.timeline({ paused: true });

  petals.forEach((petal, index) => {
    const original = originalPositions[index];

    petal.x = original.x * 0.12;
    petal.y = original.y * 0.12;
    petal.rotation = original.rotation - 0.7;

    timeline.to(
      petal,
      {
        x: original.x,
        y: original.y,
        rotation: original.rotation,
        alpha: 1,
        duration,
        ease,
      },
      index * stagger,
    );

    timeline.to(
      petal.scale,
      {
        x: original.scaleX,
        y: original.scaleY,
        duration,
        ease,
      },
      index * stagger,
    );
  });

  if (flower.center) {
    timeline.to(
      flower.center,
      {
        alpha: 1,
        duration: 0.5,
        ease: "power2.out",
      },
      0.5,
    );
  }

  return timeline;
}

export function bloomFlower(flower, options = {}) {
  const preparedFlower = prepareFlowerBloom(flower);
  const timeline = animateFlowerBloom(preparedFlower, options);

  timeline.play();

  return timeline;
}
