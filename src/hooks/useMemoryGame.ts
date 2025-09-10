import { useState } from 'react';
import type { GameImageData } from '../types/game';
import { flipCard, checkMatch, hideCards, markMatched, shuffle } from '../utils/gameLogic';

export default function useMemoryGame(initialData: GameImageData[]) {
  const [images, setImages] = useState(() => shuffle(initialData));
  const [peekIds, setPeekIds] = useState<number[]>([]);
  const [lock, setLock] = useState(false);

  const handleClick = (index: number) => {
    const clicked = images[index];

    if (lock || clicked.matched) return;

    // Double-click: immediately lock this card
    if (clicked.show && peekIds[0] === index) {
      setImages(markMatched(images, index));
      setPeekIds([]);
      return;
    }

    if (peekIds.length === 0) {
      setImages(flipCard(images, index));
      setPeekIds([index]);
    } else if (peekIds.length === 1) {
      const firstIdx = peekIds[0];
      setImages(flipCard(images, index));
      setLock(true);

      setTimeout(() => {
        if (checkMatch(images, firstIdx, index)) {
          setImages(markMatched(images, firstIdx, index));
        } else {
          setImages(hideCards(images, firstIdx, index));
        }
        setPeekIds([]);
        setLock(false);
      }, 1000);
    }
  };

  const resetGame = () => {
    setImages(shuffle(initialData).map(img => ({ ...img, show: false, matched: false })));
    setPeekIds([]);
    setLock(false);
  };

  return {
    images,
    peekIds,
    lock,
    handleClick,
    resetGame,
  };
}
