import { Container, Graphics } from "pixi.js";

export function createScene(app) {
  const world = new Container();
  const backgroundLayer = new Container();
  const bouquetLayer = new Container();
  const particleLayer = new Container();
  const foregroundLayer = new Container();

  world.addChild(backgroundLayer, bouquetLayer, particleLayer);

  app.stage.addChild(world);
  app.stage.addChild(foregroundLayer);

  const background = new Graphics();
  const centerGlow = new Graphics();

  backgroundLayer.addChild(background, centerGlow);

  const state = {
    width: 0,
    height: 0,
    centerX: 0,
    centerY: 0,
    isMobile: false,
    zoom: 0,
  };

  function resize() {
    const { width, height } = app.screen;

    state.width = width;
    state.height = height;
    state.centerX = width / 2;
    state.centerY = height / 2;
    state.isMobile = width <= 640;

    background.clear();
    background.rect(0, 0, width, height);
    background.fill("#090817");

    centerGlow.clear();
    centerGlow
      .ellipse(state.centerX, state.centerY, width * 0.38, height * 0.36)
      .fill({ color: "#58304f", alpha: 0.18 });
  }

  app.renderer.on("resize", resize);
  resize();

  return {
    app,
    world,
    backgroundLayer,
    bouquetLayer,
    particleLayer,
    foregroundLayer,
    background,
    centerGlow,
    state,
    resize,

    destroy() {
      app.renderer.off("resize", resize);

      world.destroy({ children: true });
      foregroundLayer.destroy({ children: true });
    },
  };
}
