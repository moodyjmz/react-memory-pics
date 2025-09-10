import { useState } from 'react';
import Grid from './components/Grid';
import { generateGameData } from './data/gameData';
import type { GameImageData } from './types/game';
import './App.css';
export default function App() {
  const [images, setImages] = useState<GameImageData[]>(() => generateGameData());

  const resetGame = () => {
    setImages(generateGameData());
  };

  return (
    <div className='app'>
      <h1>Memory Game</h1>
      <button onClick={resetGame}>Reset Game</button>
      <Grid data={images} setImages={setImages} />
    </div>
  );
}
