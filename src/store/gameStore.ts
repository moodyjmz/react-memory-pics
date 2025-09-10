import { create } from 'zustand';
import { type ImageData } from '../components/Box';

interface GameState {
    images: ImageData[];
    peekId: number;
    setImages: (images: ImageData[]) => void;
    setPeekId: (id: number) => void;
    resetGame: (data: ImageData[]) => void;
}

export const useGameStore = create<GameState>((set) => ({
    images: [],
    peekId: -1,
    setImages: (images) => set({ images }),
    setPeekId: (id) => set({ peekId: id }),
    resetGame: (data) => set({ images: data, peekId: -1 }),
}));
