import { gsap } from "gsap";

export function createScrollController({
  scene,
  camera,
  bouquet,
  photoReveal,
  onProgress,
}) {
  const state = {
    progress: 0,
    targetProgress: 0,
  };

  const selectedFlower =
    bouquet.flowers.find((flower) => flower.type === "peony") ??
    bouquet.flowers[0];

  camera.focusFlower(selectedFlower, 5);

  const maxProgress = 1;
  const photoStart = 0.78;
  const photoEnd = 1;

  let isDestroyed = false;
  let animationFrame = null;
  let touchStartY = 0;

  function update() {
    if (isDestroyed) return;

    state.progress += (state.targetProgress - state.progress) * 0.085;

    if (Math.abs(state.targetProgress - state.progress) < 0.001) {
      state.progress = state.targetProgress;
    }

    const zoomProgress = gsap.utils.clamp(0, 1, state.progress / photoStart);

    camera.setProgress(zoomProgress);

    const photoProgress = gsap.utils.clamp(
      0,
      1,
      (state.progress - photoStart) / (photoEnd - photoStart),
    );

    photoReveal.setProgress(photoProgress);

    bouquet.container.alpha = 1 - photoProgress;

    onProgress?.(state.progress);

    animationFrame = requestAnimationFrame(update);
  }

  function updateTarget(delta) {
    state.targetProgress = gsap.utils.clamp(
      0,
      maxProgress,
      state.targetProgress + delta,
    );
  }

  function handleWheel(event) {
    event.preventDefault();

    updateTarget(event.deltaY * 0.0008);
  }

  function handleTouchStart(event) {
    touchStartY = event.touches[0].clientY;
  }

  function handleTouchMove(event) {
    event.preventDefault();

    const currentY = event.touches[0].clientY;
    const delta = touchStartY - currentY;

    updateTarget(delta * 0.002);

    touchStartY = currentY;
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "PageDown") {
      event.preventDefault();
      updateTarget(0.08);
    }

    if (event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      updateTarget(-0.08);
    }

    if (event.key === "Home") {
      event.preventDefault();
      state.targetProgress = 0;
    }

    if (event.key === "End") {
      event.preventDefault();
      state.targetProgress = 1;
    }
  }

  scene.app.canvas.addEventListener("wheel", handleWheel, {
    passive: false,
  });

  scene.app.canvas.addEventListener("touchstart", handleTouchStart, {
    passive: true,
  });

  scene.app.canvas.addEventListener("touchmove", handleTouchMove, {
    passive: false,
  });

  window.addEventListener("keydown", handleKeyDown);

  animationFrame = requestAnimationFrame(update);

  return {
    state,

    setProgress(progress) {
      state.targetProgress = gsap.utils.clamp(0, maxProgress, progress);
    },

    destroy() {
      isDestroyed = true;

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      scene.app.canvas.removeEventListener("wheel", handleWheel);
      scene.app.canvas.removeEventListener("touchstart", handleTouchStart);
      scene.app.canvas.removeEventListener("touchmove", handleTouchMove);

      window.removeEventListener("keydown", handleKeyDown);
    },
  };
}
