import { gsap } from "gsap";

export function createTouchController({
  element,
  onProgress,
  initialProgress = 0,
}) {
  const state = {
    progress: initialProgress,
    startProgress: initialProgress,
    startY: 0,
    startDistance: 0,
    isPinching: false,
  };

  let activeTween = null;

  function clampProgress(value) {
    return gsap.utils.clamp(0, 1, value);
  }

  function getDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;

    return Math.hypot(dx, dy);
  }

  function updateProgress(value) {
    state.progress = clampProgress(value);
    onProgress?.(state.progress);
  }

  function handleTouchStart(event) {
    activeTween?.kill();

    if (event.touches.length === 1) {
      state.startY = event.touches[0].clientY;
      state.startProgress = state.progress;
      state.isPinching = false;
    }

    if (event.touches.length === 2) {
      state.startDistance = getDistance(event.touches);
      state.startProgress = state.progress;
      state.isPinching = true;
    }
  }

  function handleTouchMove(event) {
    if (event.touches.length === 1 && !state.isPinching) {
      event.preventDefault();

      const deltaY = state.startY - event.touches[0].clientY;

      updateProgress(state.startProgress + deltaY * 0.002);
    }

    if (event.touches.length === 2) {
      event.preventDefault();

      const distance = getDistance(event.touches);
      const difference = distance - state.startDistance;

      updateProgress(state.startProgress + difference * 0.003);
    }
  }

  function handleTouchEnd(event) {
    if (event.touches.length < 2) {
      state.isPinching = false;
    }

    if (event.touches.length === 1) {
      state.startY = event.touches[0].clientY;
      state.startProgress = state.progress;
    }
  }

  element.addEventListener("touchstart", handleTouchStart, { passive: true });

  element.addEventListener("touchmove", handleTouchMove, { passive: false });

  element.addEventListener("touchend", handleTouchEnd, { passive: true });

  element.addEventListener("touchcancel", handleTouchEnd, { passive: true });

  return {
    state,

    setProgress(value) {
      updateProgress(value);
    },

    animateTo(value, duration = 0.8) {
      activeTween?.kill();

      activeTween = gsap.to(state, {
        progress: clampProgress(value),
        duration,
        ease: "power3.out",
        onUpdate() {
          onProgress?.(state.progress);
        },
      });

      return activeTween;
    },

    destroy() {
      activeTween?.kill();

      element.removeEventListener("touchstart", handleTouchStart);
      element.removeEventListener("touchmove", handleTouchMove);
      element.removeEventListener("touchend", handleTouchEnd);
      element.removeEventListener("touchcancel", handleTouchEnd);
    },
  };
}
