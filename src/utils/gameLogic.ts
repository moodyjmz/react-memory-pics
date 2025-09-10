import type { GameImageData } from '../types/game';

/** Shuffle an array (Durstenfeld algorithm) */
export function shuffle<T>(arr: readonly T[]): T[] {
  const result = arr.slice();
  for (let i = result.length - 1; i >= 1; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Flip a card at a given index */
export function flipCard(images: GameImageData[], index: number): GameImageData[] {
  return images.map((img, i) => (i === index ? { ...img, show: true } : img));
}

/** Check if two cards match */
export function checkMatch(images: GameImageData[], firstIdx: number, secondIdx: number): boolean {
  return images[firstIdx].image === images[secondIdx].image;
}

/** Hide two cards */
export function hideCards(images: GameImageData[], firstIdx: number, secondIdx: number): GameImageData[] {
  return images.map((img, i) => {
    if (i === firstIdx || i === secondIdx) return { ...img, show: false };
    return img;
  });
}

/** Mark one or two cards as matched */
export function markMatched(
  images: GameImageData[],
  firstIdx: number,
  secondIdx?: number
): GameImageData[] {
  return images.map((img, i) => {
    if (i === firstIdx || i === secondIdx) return { ...img, show: true, matched: true };
    return img;
  });
}
