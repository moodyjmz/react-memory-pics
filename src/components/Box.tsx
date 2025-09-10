import type { GameImageData } from '../types/game';

interface BoxProps {
  data: GameImageData;
  index: number;
  peekId: number;
  clickHandler: (index: number) => void;
}

export default function Box({ data, index, peekId, clickHandler }: BoxProps) {
  const onClick = () => {
    clickHandler(index);
  };

  const boxClass = `box ${data.show || index === peekId ? 'show' : ''}`;

  return (
    <div className={boxClass} onClick={onClick}>
      <img src={data.image} alt={`Box ${data.index}`} />
    </div>
  );
}
