import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { useStores } from '../stores/StoreContext.tsx';
import type { City } from '../types/City.ts';

export type WeatherCardProps = {
    city: City;
    onRemove: (cityId: string) => void;
};

const REFRESH_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

// observer() makes this component re-render whenever store values it reads change.
const WeatherCard = observer(function WeatherCard(weatherCardProps: WeatherCardProps) {
    const { weatherStore } = useStores();
    const { city, onRemove } = weatherCardProps;

    // Fetch when the card mounts (or when it's given a different city), then every 10 minutes.
    useEffect(() => {
        weatherStore.loadWeather(city);

        const intervalId = setInterval(() => weatherStore.loadWeather(city), REFRESH_INTERVAL_MS);

        // Cleanup: React runs this when the card is removed (or before re-running the effect).
        // Without it, the timer keeps fetching weather for a card that's no longer on screen.
        return () => clearInterval(intervalId);
    }, [weatherStore, city]);

    const weather = weatherStore.getWeather(city.id);
    const error = weatherStore.getError(city.id);
    const isLoading = weatherStore.isLoading(city.id);

    return (
        <Card sx={{ width: 320 }}>
            <CardContent>
                <Typography variant="h5" component="h2">
                    {city.name}
                </Typography>
                {city.region && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        {city.region}
                    </Typography>
                )}

                {isLoading && <CircularProgress size={24} aria-label={`Loading weather for ${city.name}`} />}
                {error && <Alert severity="error">{error}</Alert>}
                {!isLoading && weather && (
                    <Typography variant="body1">{weatherStore.getSummary(city.id)}</Typography>
                )}
            </CardContent>
            <CardActions>
                <Button size="small" onClick={() => weatherStore.loadWeather(city)}>
                    Refresh
                </Button>
                <Button size="small" color="error" onClick={() => onRemove(city.id)}>
                    Remove
                </Button>
            </CardActions>
        </Card>
    );
});

export default WeatherCard;
