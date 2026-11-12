import { useState } from 'react'
import TestButton, { ButtonColor, type ButtonProps } from './components/TestButton.tsx'
import WeatherCard from './components/WeatherCard.tsx'

const colors = Object.values(ButtonColor);

function App() {
  const [color, setColor] = useState<ButtonColor>(ButtonColor.BLUE);

  const handleClick = () => {
    setColor((prev) => {
      const nextIndex = (colors.indexOf(prev) + 1) % colors.length;
      return colors[nextIndex];
    });
  }

  const buttonProps: ButtonProps = {
    buttonText: 'Click Me!',
    buttonColor: color,
    onClick: handleClick
  }

  return (
    <>
      <TestButton {...buttonProps} />
      <WeatherCard city="Chicago" latitude={41.88} longitude={-87.63} />
    </>
  )
}

export default App
