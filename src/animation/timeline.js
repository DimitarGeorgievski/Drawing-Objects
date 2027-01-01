import { gsap } from "gsap";
import { createBouquetFormation } from "./bouqetFormation.js";

export function createMainTimeline({ scene, bouquet, particles, intro, hint }) {
  const formation = createBouquetFormation(bouquet);

  const timeline = gsap.timeline({
    paused: true,
  });

  bouquet.container.alpha = 0;
  bouquet.container.scale.set(
    bouquet.container.scale.x * 0.85,
    bouquet.container.scale.y * 0.85,
  );

  particles.container.alpha = 0;

  timeline.to(
    bouquet.container,
    {
      alpha: 1,
      duration: 1.2,
      ease: "power3.out",
    },
    0,
  );

  timeline.to(
    bouquet.container.scale,
    {
      x: bouquet.container.scale.x / 0.85,
      y: bouquet.container.scale.y / 0.85,
      duration: 1.2,
      ease: "power3.out",
    },
    0,
  );

  timeline.add(formation.timeline, 0.5);
  formation.timeline.paused(false);

  timeline.to(
    particles.container,
    {
      alpha: 1,
      duration: 1.5,
      ease: "power2.out",
    },
    3.5,
  );

  if (intro) {
    timeline.fromTo(
      intro,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      },
      0,
    );
  }

  if (hint) {
    timeline.fromTo(
      hint,
      { opacity: 0, y: 10 },
      {
        opacity: 0.75,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      4.5,
    );
  }

  return {
    timeline,
    formation,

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
      formation.destroy();
    },
  };
}
