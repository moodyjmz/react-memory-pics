import Grid from './feature/Grid';
import { shuffle } from './utilities/shuffle';
import './App.css';

export default function App() {
  const data = [
    "https://images.unsplash.com/photo-1626808642875-0aa545482dfb?w=640&h=425",
    "https://images.unsplash.com/photo-1546842931-886c185b4c8c?w=640&h=425",
    "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=640&h=425",
    "https://images.unsplash.com/photo-1442458017215-285b83f65851?w=640&h=425",
    "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?w=640&h=425",
    "https://images.unsplash.com/photo-1591181520189-abcb0735c65d?w=640&h=425",
  ];
  // duplicate the data 
  const imageData: object[] = [];
  data.forEach((image) => {
    imageData.push({ image, show: false });
    imageData.push({ image, show: false });
  });
  return (
    <div className="App">
      <h1>Memory Game</h1>
      <Grid data={shuffle(imageData)} />
    </div>
  )
}