import { flipCard, checkMatch, hideCards, markMatched, shuffle } from '../utils/gameLogic';
import type { GameImageData } from '../types/game';

const images: GameImageData[] = [
  { image: 'a.png', show: false, matched: false },
  { image: 'b.png', show: false, matched: false },
];

test('flipCard flips the correct card', () => {
  const result = flipCard(images, 0);
  expect(result[0].show).toBe(true);
  expect(result[1].show).toBe(false);
});

test('checkMatch returns true for matching images', () => {
  const matchImages: GameImageData[] = [
    { image: 'x.png', show: false, matched: false },
    { image: 'x.png', show: false, matched: false },
  ];
  expect(checkMatch(matchImages, 0, 1)).toBe(true);
});

test('hideCards hides selected cards', () => {
  const flipped = flipCard(images, 0);
  const result = hideCards(flipped, 0, 1);
  expect(result[0].show).toBe(false);
  expect(result[1].show).toBe(false);
});

test('markMatched marks cards as matched', () => {
  const result = markMatched(images, 0);
  expect(result[0].matched).toBe(true);
  expect(result[0].show).toBe(true);
  expect(result[1].matched).toBe(false);
});

test('shuffle returns array with same elements', () => {
  const shuffled = shuffle(images);
  expect(shuffled).toHaveLength(images.length);
  expect(shuffled).toEqual(expect.arrayContaining(images));
});
