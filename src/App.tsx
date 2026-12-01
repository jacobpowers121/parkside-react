import { useState } from 'react'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import TestButton, { ButtonColor, type ButtonProps } from './components/TestButton.tsx'
import WeatherCard, { type WeatherCardProps } from './components/WeatherCard.tsx'

const colors = Object.values(ButtonColor);

function App() {
  const [color, setColor] = useState<ButtonColor>(ButtonColor.BLUE);

  const handleClick = () => {
    setColor((current) => {
      const nextIndex = (colors.indexOf(current) + 1) % colors.length;
      return colors[nextIndex];
    });
  }

  const buttonProps: ButtonProps = {
    buttonText: 'Click Me!',
    buttonColor: color,
    onClick: handleClick
  }

  const weatherCardProps: WeatherCardProps = {
    city: 'Chicago',
    latitude: 41.88,
    longitude: -87.63
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      <Stack spacing={6} sx={{ alignItems: 'flex-start' }}>
        <TestButton {...buttonProps} />
        <WeatherCard {...weatherCardProps} />
      </Stack>
    </Container>
  )
}

export default App
