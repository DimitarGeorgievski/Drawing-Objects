export function getResponsiveConfig(width, height) {
  const isMobile = width <= 640;
  const isTablet = width > 640 && width <= 1024;
  const isShortScreen = height <= 650;

  let bouquetScale = 1;
  let bouquetOffsetY = 0;
  let flowerScale = 1;
  let cameraZoom = 5;

  if (isMobile) {
    bouquetScale = Math.min(width / 430, height / 760, 1);

    bouquetOffsetY = height * 0.1;
    flowerScale = 0.85;
    cameraZoom = 3.8;
  } else if (isTablet) {
    bouquetScale = 0.82;
    bouquetOffsetY = height * 0.04;
    flowerScale = 0.95;
    cameraZoom = 4.5;
  } else {
    bouquetScale = Math.min(width / 1100, height / 850, 1);

    bouquetOffsetY = height * 0.02;
    flowerScale = 1;
    cameraZoom = 5;
  }

  if (isShortScreen) {
    bouquetScale *= 0.82;
    bouquetOffsetY += 15;
  }

  return {
    isMobile,
    isTablet,
    isShortScreen,
    bouquetScale,
    bouquetOffsetY,
    flowerScale,
    cameraZoom,
    centerX: width / 2,
    centerY: height / 2,
    width,
    height,
  };
}

export function applyResponsiveConfig(target, config) {
  target.scale.set(config.bouquetScale);
  target.x = config.centerX;
  target.y = config.centerY + config.bouquetOffsetY;
}

export function getResponsiveFlowerPosition(flower, config) {
  return {
    x: config.centerX + flower.x * config.bouquetScale,
    y: config.centerY + flower.y * config.bouquetScale,
  };
}
