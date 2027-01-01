import { Container, Graphics } from "pixi.js";
import { gsap } from "gsap";

const PARTICLE_COLORS = ["#ffd6a5", "#ff9fc8", "#d9b5ff", "#fff0d2", "#f58bb5"];

export function createParticles(scene, count = 45) {
  const container = new Container();
  const particles = [];
  const animations = [];

  scene.particleLayer.addChild(container);

  function createParticle() {
    const particle = new Container();
    const size = Math.random() > 0.8 ? 4 : 2;
    const color =
      PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];

    const glow = new Graphics();
    glow.rect(-size, -size, size * 3, size * 3).fill({ color, alpha: 0.12 });

    const pixel = new Graphics();
    pixel.rect(0, 0, size, size).fill(color);

    const highlight = new Graphics();
    highlight.rect(0, 0, 2, 2).fill("#ffffff");

    particle.addChild(glow, pixel, highlight);

    particle.x = Math.random() * scene.state.width;
    particle.y = Math.random() * scene.state.height;
    particle.alpha = 0;

    container.addChild(particle);

    const floatDistance = 20 + Math.random() * 45;
    const duration = 2.5 + Math.random() * 4;

    const floatAnimation = gsap.to(particle, {
      y: particle.y - floatDistance,
      duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: Math.random() * 3,
    });

    const glowAnimation = gsap.to(particle, {
      alpha: 0.25 + Math.random() * 0.7,
      duration: 1 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: Math.random() * 2,
    });

    animations.push(floatAnimation, glowAnimation);
    particles.push(particle);
  }

  for (let i = 0; i < count; i += 1) {
    createParticle();
  }

  function resize() {
    const { width, height } = scene.state;

    particles.forEach((particle) => {
      if (particle.x > width) particle.x = Math.random() * width;
      if (particle.y > height) particle.y = Math.random() * height;
    });
  }

  return {
    container,
    particles,
    resize,
    destroy() {
      animations.forEach((animation) => animation.kill());
      container.destroy({ children: true });
    },
  };
}
