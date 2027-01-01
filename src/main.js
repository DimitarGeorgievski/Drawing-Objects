import "./style.css";

import { Application } from "pixi.js";

import { createScene } from "./scene/createScene.js";
import { createBackground } from "./scene/background.js";
import { createBouquet } from "./scene/bouqete.js";
import { createParticles } from "./scene/particles.js";
import { loadFlowerSprites } from "./scene/flowers.js";
import { loadStemSprites } from "./scene/stems.js";
import { loadLeafSprites } from "./scene/leaves.js";
import { createMainTimeline } from "./animation/timeline.js";
import { createCameraZoom } from "./animation/cameraZoom.js";
import { createPhotoReveal } from "./animation/photoReveal.js";

import { createScrollController } from "./interaction/scrollController.js";

import {
  getResponsiveConfig,
  applyResponsiveConfig,
} from "./utils/responsive.js";

const sceneElement = document.querySelector("#scene");
const canvasHost = document.querySelector("#canvas-host");
const introElement = document.querySelector("#intro");
const hintElement = document.querySelector("#hint");

if (!sceneElement || !canvasHost) {
  throw new Error("Scene elements could not be found.");
}

if (hintElement) {
  hintElement.id = "scroll-hint";
}

await Promise.all([loadFlowerSprites(), loadStemSprites(), loadLeafSprites()]);

const app = new Application();

await app.init({
  background: "#090817",
  antialias: false,
  autoDensity: true,
  resolution: Math.min(window.devicePixelRatio || 1, 2),
  resizeTo: sceneElement,
  preference: "webgl",
});

canvasHost.appendChild(app.canvas);

app.canvas.setAttribute("aria-label", "Animated pixel-art flower bouquet");

const scene = createScene(app);
const background = createBackground(scene);

const bouquet = createBouquet();
scene.bouquetLayer.addChild(bouquet.container);

const particles = createParticles(scene, 45);
const photoReveal = createPhotoReveal(scene);

await photoReveal.loadPhoto("/assets/photo/slika.png");

const camera = createCameraZoom(scene, bouquet);
function updateResponsiveLayout() {
  const config = getResponsiveConfig(scene.state.width, scene.state.height);

  scene.state.isMobile = config.isMobile;

  applyResponsiveConfig(bouquet.container, config);
}

updateResponsiveLayout();

const mainTimeline = createMainTimeline({
  scene,
  bouquet,
  particles,
  intro: introElement,
  hint: hintElement,
});

const scrollController = createScrollController({
  scene,
  camera,
  bouquet,
  photoReveal,
  onProgress(progress) {
    if (hintElement) {
      hintElement.style.opacity = String(Math.max(0, 0.75 - progress));
    }
  },
});

function handleResize() {
  updateResponsiveLayout();
  background.resize();
  particles.resize();
  photoReveal.resizePhoto();
}

app.renderer.on("resize", handleResize);

mainTimeline.play();

function destroyScene() {
  app.renderer.off("resize", handleResize);

  scrollController.destroy();
  camera.destroy();
  photoReveal.destroy();
  mainTimeline.destroy();
  background.destroy();
  particles.destroy();

  scene.destroy();

  app.destroy(true);
}

window.addEventListener("beforeunload", destroyScene, {
  once: true,
});

window.__BOUQUET_SCENE__ = {
  app,
  scene,
  background,
  bouquet,
  particles,
  camera,
  photoReveal,
  mainTimeline,
  scrollController,
};
