import { useEffect } from 'react';
import { Link } from 'react-router';
import { observer } from 'mobx-react-lite';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AirIcon from '@mui/icons-material/Air';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import RefreshIcon from '@mui/icons-material/Refresh';
import WeatherIcon from './WeatherIcon.tsx';
import { useStores } from '../stores/StoreContext.tsx';
import type { City } from '../types/City.ts';
import { describeWeather } from '../utils/describeWeather.ts';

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
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 150ms ease, box-shadow 150ms ease',
                '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 },
            }}
        >
            {/* The whole top of the card is a link to the city's detail page. */}
            <CardActionArea component={Link} to={`/city/${city.id}`} sx={{ flexGrow: 1 }}>
                <CardContent>
                    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="h6" component="h2" noWrap>
                                {city.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" noWrap>
                                {city.region ?? ' '}
                            </Typography>
                        </Box>
                        {weather ? (
                            <WeatherIcon code={weather.weather_code} sx={{ fontSize: 40 }} />
                        ) : (
                            <Skeleton variant="circular" width={40} height={40} />
                        )}
                    </Stack>

                    {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

                    {/* While loading for the first time there's no data yet: show grey placeholders. */}
                    {!weather && !error && (
                        <Box sx={{ mt: 2 }}>
                            <Skeleton width="45%" height={56} />
                            <Skeleton width="70%" />
                        </Box>
                    )}

                    {weather && (
                        <Box sx={{ mt: 2, opacity: isLoading ? 0.5 : 1, transition: 'opacity 150ms' }}>
                            <Typography variant="h3" component="p" sx={{ fontWeight: 300, lineHeight: 1.1 }}>
                                {Math.round(weather.temperature_2m)}°
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                {describeWeather(weather.weather_code)}
                            </Typography>
                            <Stack direction="row" spacing={0.5} sx={{ mt: 0.5, alignItems: 'center', color: 'text.secondary' }}>
                                <AirIcon fontSize="inherit" />
                                <Typography variant="body2">{Math.round(weather.wind_speed_10m)} mph</Typography>
                            </Stack>
                        </Box>
                    )}
                </CardContent>
            </CardActionArea>

            <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
                <Tooltip title="Refresh">
                    <IconButton size="small" aria-label={`Refresh ${city.name}`} onClick={() => weatherStore.loadWeather(city)}>
                        <RefreshIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Remove">
                    <IconButton size="small" aria-label={`Remove ${city.name}`} onClick={() => onRemove(city.id)}>
                        <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
            </CardActions>
        </Card>
    );
});

export default WeatherCard;
