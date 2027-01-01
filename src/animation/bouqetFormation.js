import { gsap } from "gsap";
import { prepareFlowerBloom, animateFlowerBloom } from "./flowerBloom.js";

export function createBouquetFormation(bouquet) {
  const timeline = gsap.timeline({ paused: true });

  const preparedFlowers = bouquet.flowers.map((flower) =>
    prepareFlowerBloom(flower),
  );

  bouquet.stems.forEach((stem) => {
    stem.setGrowth(0);

    timeline.to(
      { progress: 0 },
      {
        progress: 1,
        duration: 1.8,
        onUpdate() {
          stem.setGrowth(this.targets()[0].progress);
        },
        ease: "power2.out",
      },
      0,
    );
  });

  bouquet.leaves.forEach((leafPair, index) => {
    leafPair.container.alpha = 0;
    leafPair.container.scale.set(0.2);

    const start = 0.9 + index * 0.1;

    timeline.to(
      leafPair.container,
      {
        alpha: 1,
        duration: 0.65,
        ease: "power2.out",
      },
      start,
    );

    timeline.to(
      leafPair.container.scale,
      {
        x: 1,
        y: 1,
        duration: 0.9,
        ease: "back.out(1.7)",
      },
      start,
    );
  });

  preparedFlowers.forEach((preparedFlower, index) => {
    const bloomTimeline = animateFlowerBloom(preparedFlower, {
      duration: 1.5,
      stagger: 0.035,
      ease: "back.out(1.5)",
    });

    timeline.add(bloomTimeline, 1.8 + index * 0.3);
  });

  bouquet.wrapping.alpha = 0;
  bouquet.ribbon.alpha = 0;

  timeline.to(
    bouquet.wrapping,
    {
      alpha: 1,
      duration: 1,
      ease: "power2.out",
    },
    3.2,
  );

  timeline.fromTo(
    bouquet.ribbon.scale,
    { x: 0.2, y: 0.2 },
    {
      x: 1,
      y: 1,
      duration: 0.9,
      ease: "elastic.out(1, 0.55)",
    },
    3.8,
  );

  timeline.to(
    bouquet.ribbon,
    {
      alpha: 1,
      duration: 0.5,
      ease: "power2.out",
    },
    3.8,
  );

  return {
    timeline,
    preparedFlowers,
    play() {
      timeline.play(0);
    },
    pause() {
      timeline.pause();
    },
    restart() {
      timeline.restart();
    },
    destroy() {
      timeline.kill();
    },
  };
}
