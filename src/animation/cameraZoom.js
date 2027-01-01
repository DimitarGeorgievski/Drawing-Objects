
import { gsap } from 'gsap'

export function createCameraZoom(scene, bouquet) {
  const camera = scene.world

  const state = {
    progress: 0,
    targetX: 0,
    targetY: 0,
    targetScale: 5,
  }

  function getFlowerPosition(flower) {
    const globalPosition = flower.container.getGlobalPosition()
    const localPosition = camera.toLocal(globalPosition)

    return {
      x: localPosition.x,
      y: localPosition.y,
    }
  }

  function focusFlower(flower, targetScale = 5) {
    const position = getFlowerPosition(flower)

    state.targetX = position.x
    state.targetY = position.y
    state.targetScale = targetScale

    return position
  }

  function updateCamera(progress) {
    const amount = gsap.utils.clamp(0, 1, progress)

    camera.pivot.set(
      state.targetX * amount,
      state.targetY * amount,
    )

    camera.position.set(
      scene.state.centerX * amount,
      scene.state.centerY * amount,
    )

    camera.scale.set(
      gsap.utils.interpolate(1, state.targetScale, amount),
    )

    state.progress = amount
  }

  function setProgress(progress) {
    updateCamera(progress)
  }

  function zoomToFlower(
    flower,
    {
      scale = 5,
      duration = 2,
      ease = 'power3.inOut',
    } = {},
  ) {
    focusFlower(flower, scale)

    return gsap.to(state, {
      progress: 1,
      duration,
      ease,
      onUpdate() {
        updateCamera(state.progress)
      },
    })
  }

  function reset({ duration = 1.5 } = {}) {
    return gsap.to(state, {
      progress: 0,
      duration,
      ease: 'power3.inOut',
      onUpdate() {
        updateCamera(state.progress)
      },
    })
  }

  function destroy() {
    gsap.killTweensOf(state)

    camera.pivot.set(0, 0)
    camera.position.set(0, 0)
    camera.scale.set(1)
  }

  return {
    state,
    focusFlower,
    setProgress,
    zoomToFlower,
    reset,
    destroy,
  }
}
