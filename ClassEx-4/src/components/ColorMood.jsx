import { useState } from 'react';

const colorMoods = [
  { color: '#FF6B6B', mood: 'Energetic' },
  { color: '#4ECDC4', mood: 'Calm' },
  { color: '#FFD93D', mood: 'Happy' },
  { color: '#95A5A6', mood: 'Neutral' },
  { color: '#6C5CE7', mood: 'Creative' }
];

function ColorMood() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleChangeColor = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % colorMoods.length);
  };

  return (
    <div className="color-mood" data-testid="color-mood">
      <div
        className="color-box"
        style={{
          backgroundColor: colorMoods[currentIndex].color,
          width: '100px',
          height: '100px',
          margin: '20px auto',
          borderRadius: '8px'
        }}
        data-testid="color-box"
      />
      <p data-testid="mood-text">
        Current Mood: <strong>{colorMoods[currentIndex].mood}</strong>
      </p>
      <button onClick={handleChangeColor} data-testid="change-button">
        Change Mood
      </button>
    </div>
  );
}

export default ColorMood;