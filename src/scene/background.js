import { Container, Graphics } from "pixi.js";
import { gsap } from "gsap";

export function createBackground(scene) {
  const layer = new Container();

  const base = new Graphics();
  const glow = new Graphics();
  const stars = new Container();

  layer.addChild(base, glow, stars);
  scene.backgroundLayer.addChild(layer);

  const starColors = [0xffd8b0, 0xffa9ce, 0xd6b5ff, 0xffedcf];

  const starAnimations = [];

  function createStar(index) {
    const size = Math.random() > 0.85 ? 3 : 2;
    const star = new Graphics();

    star.rect(0, 0, size, size);
    star.fill(starColors[index % starColors.length]);

    star.x = Math.random() * scene.state.width;
    star.y = Math.random() * scene.state.height;
    star.alpha = 0;

    stars.addChild(star);

    const animation = gsap.to(star, {
      alpha: 0.2 + Math.random() * 0.65,
      duration: 1.5 + Math.random() * 3,
      repeat: -1,
      yoyo: true,
      delay: Math.random() * 3,
      ease: "sine.inOut",
    });

    starAnimations.push(animation);
  }

  for (let i = 0; i < 65; i += 1) {
    createStar(i);
  }

  function resize() {
    const { width, height } = scene.state;

    base.clear();
    base.rect(0, 0, width, height);
    base.fill("#090817");

    glow.clear();
    glow
      .ellipse(width / 2, height * 0.49, width * 0.42, height * 0.38)
      .fill({ color: "#43264f", alpha: 0.2 });

    stars.children.forEach((star) => {
      star.x = Math.random() * width;
      star.y = Math.random() * height;
    });
  }

  resize();

  return {
    layer,
    resize,
    destroy() {
      starAnimations.forEach((animation) => animation.kill());
      layer.destroy({ children: true });
    },
  };
}
