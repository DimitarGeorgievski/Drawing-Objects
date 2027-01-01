import { Assets, Container, Sprite } from "pixi.js";

export function createPhotoReveal(scene) {
  const container = new Container();

  container.alpha = 0;
  container.visible = false;
  container.eventMode = "none";

  scene.foregroundLayer.addChild(container);

  let photo = null;
  let photoTexture = null;
  let baseScale = 1;

  function loadPhoto(imagePath = "/assets/photo/slika.png") {
    return Assets.load(imagePath).then((texture) => {
      if (photo) {
        container.removeChild(photo);
        photo.destroy();
      }

      photoTexture = texture;
      photoTexture.source.scaleMode = "nearest";

      photo = new Sprite(photoTexture);
      photo.anchor.set(0.5);
      photo.roundPixels = true;

      container.addChild(photo);

      resizePhoto();
      setProgress(0);

      return photo;
    });
  }

  function resizePhoto() {
    if (!photo) return;

    const { width, height, isMobile } = scene.state;

    const topSpace = isMobile ? height * 0.23 : height * 0.22;
    const bottomSpace = isMobile ? 35 : 55;
    const sideSpace = isMobile ? 24 : 60;

    const availableHeight = height - topSpace - bottomSpace;
    const availableWidth = width - sideSpace * 2;

    baseScale = Math.min(
      availableWidth / photo.texture.width,
      availableHeight / photo.texture.height,
    );

    container.position.set(0, 0);

    photo.position.set(width / 2, topSpace + availableHeight / 2);

    setProgress(container.alpha);
  }

  function setProgress(progress) {
    if (!photo) return;

    const amount = Math.max(0, Math.min(1, progress));

    container.visible = amount > 0;
    container.alpha = amount;

    const startScale = 1.8;
    const endScale = 1;

    const zoomScale = startScale + (endScale - startScale) * amount;

    photo.scale.set(baseScale * zoomScale);
  }

  function destroy() {
    if (photo) {
      container.removeChild(photo);
      photo.destroy();
      photo = null;
    }

    container.destroy({ children: true });
    photoTexture = null;
  }

  return {
    container,
    loadPhoto,
    resizePhoto,
    setProgress,
    destroy,
  };
}
