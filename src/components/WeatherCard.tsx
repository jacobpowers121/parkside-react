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

export type WeatherCardProps = {
    city: string;
    latitude: number;
    longitude: number;
};

// observer() makes this component re-render whenever store values it reads change.
const WeatherCard = observer(function WeatherCard(weatherCardProps: WeatherCardProps) {
    const { weatherStore } = useStores();

    // Fetch once when the component mounts (or when the location changes).
    useEffect(() => {
        weatherStore.loadWeather(weatherCardProps.latitude, weatherCardProps.longitude);
    }, [weatherStore, weatherCardProps.latitude, weatherCardProps.longitude]);

    if (weatherStore.isLoading) return <CircularProgress aria-label="Loading weather" />;
    if (weatherStore.error) return <Alert severity="error">{weatherStore.error}</Alert>;
    if (!weatherStore.weather) return null;

    return (
        <Card sx={{ width: 320 }}>
            <CardContent>
                <Typography variant="h5" component="h2" gutterBottom>
                    Weather in {weatherCardProps.city}
                </Typography>
                <Typography variant="body1">{weatherStore.summary}</Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={() => weatherStore.loadWeather(weatherCardProps.latitude, weatherCardProps.longitude)}>
                    Refresh
                </Button>
            </CardActions>
        </Card>
    );
});

export default WeatherCard;
