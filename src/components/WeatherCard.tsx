import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { useStores } from '../stores/StoreContext.tsx';

type WeatherCardProps = {
    city: string;
    latitude: number;
    longitude: number;
};

// observer() makes this component re-render whenever store values it reads change.
const WeatherCard = observer(function WeatherCard({ city, latitude, longitude }: WeatherCardProps) {
    const { weatherStore } = useStores();

    // Fetch once when the component mounts (or when the location changes).
    useEffect(() => {
        weatherStore.loadWeather(latitude, longitude);
    }, [weatherStore, latitude, longitude]);

    if (weatherStore.isLoading) return <p>Loading weather…</p>;
    if (weatherStore.error) return <p>Error: {weatherStore.error}</p>;
    if (!weatherStore.weather) return null;

    return (
        <div>
            <h2>Weather in {city}</h2>
            <p>{weatherStore.summary}</p>
            <button type="button" onClick={() => weatherStore.loadWeather(latitude, longitude)}>
                Refresh
            </button>
        </div>
    );
});

export default WeatherCard;
