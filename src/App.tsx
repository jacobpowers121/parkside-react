import { useState } from 'react'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import TestButton, { ButtonColor, type ButtonProps } from './components/TestButton.tsx'
import WeatherCard, { type WeatherCardProps } from './components/WeatherCard.tsx'
import AddCityForm from './components/AddCityForm.tsx'
import ThemeToggle from './components/ThemeToggle.tsx'
import { useLocalStorage } from './hooks/useLocalStorage.ts'
import { useStores } from './stores/StoreContext.tsx'
import type { City } from './types/City.ts'

const colors = Object.values(ButtonColor);

// Cities shown when the app first loads. The ids are Open-Meteo geocoding ids, so
// searching "Chicago" in the form finds the same id and won't add a duplicate.
const initialCities: City[] = [
  { id: '4887398', name: 'Chicago', region: 'Illinois', latitude: 41.85, longitude: -87.65 },
  { id: '5128581', name: 'New York', region: 'New York', latitude: 40.71, longitude: -74.01 },
];

function App() {
  const { weatherStore } = useStores();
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

  // The list of cities lives in React state, saved to localStorage so it survives a reload.
  // We never change the array in place: adding and removing both create a NEW array so React notices the change.
  const [cities, setCities] = useLocalStorage<City[]>('cities', initialCities);

  const handleAddCity = (city: City) => {
    setCities((current) =>
      current.some((c) => c.id === city.id) ? current : [city, ...current]
    );
  }

  const handleRemoveCity = (cityId: string) => {
    setCities((current) => current.filter((c) => c.id !== cityId));
    weatherStore.removeCity(cityId);
  }

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      <Stack spacing={6} sx={{ alignItems: 'flex-start' }}>
        <ThemeToggle />
        <TestButton {...buttonProps} />
        <AddCityForm onAdd={handleAddCity} />
        <Stack spacing={2}>
          {cities.map((city) => {
            const weatherCardProps: WeatherCardProps = {
              city,
              onRemove: handleRemoveCity
            };
            // `key` tells React which card is which between renders. Use a stable id, not the array index.
            return <WeatherCard key={city.id} {...weatherCardProps} />;
          })}
        </Stack>
      </Stack>
    </Container>
  )
}

export default App
