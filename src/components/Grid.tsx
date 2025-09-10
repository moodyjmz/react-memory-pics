import Box from './Box';
import type { GameImageData } from '../types/game';
import useMemoryGame from '../hooks/useMemoryGame';

interface GridProps {
  data: GameImageData[];
}

export default function Grid({ data }: GridProps) {
  const { images, peekIds, handleClick, resetGame } = useMemoryGame(data);

  return (
    <div>
      <div className='grid'>
        {images.map((imageData, index) => (
          <Box
            key={index}
            data={imageData}
            index={index}
            peekId={peekIds[peekIds.length - 1] ?? -1}
            clickHandler={handleClick}
          />
        ))}
      </div>
      <button onClick={resetGame} className='reset-button'>
        Reset Game
      </button>
    </div>
  );
}
