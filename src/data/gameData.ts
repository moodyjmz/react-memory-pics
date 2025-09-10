import type { GameImageData } from '../types/game';
import { shuffle } from '../utils/shuffle';
import { rawImages } from './images';

export function generateGameData(): GameImageData[] {
  const doubled = [...rawImages, ...rawImages];
  return shuffle(doubled).map((img, idx) => ({
    image: img,
    index: idx,
    show: false,
    matched: false,
  }));
}
