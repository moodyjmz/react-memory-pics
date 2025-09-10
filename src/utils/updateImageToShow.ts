import type { GameImageData } from '../types/game';

export function updateImageToShow(
  images: GameImageData[],
  index: number,
  callback: (images: GameImageData[]) => void
): void {
  const newImages = [...images];
  newImages[index] = { ...newImages[index], show: true };
  callback(newImages);
}
