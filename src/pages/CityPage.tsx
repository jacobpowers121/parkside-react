import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { observer } from 'mobx-react-lite';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AirIcon from '@mui/icons-material/Air';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import OpacityIcon from '@mui/icons-material/Opacity';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import WeatherIcon from '../components/WeatherIcon.tsx';
import NotFoundPage from './NotFoundPage.tsx';
import { useCities } from '../hooks/useCities.ts';
import { useStores } from '../stores/StoreContext.tsx';
import { describeWeather } from '../utils/describeWeather.ts';

// "2026-12-08" -> "Mon". Adding T00:00 makes JavaScript read it as LOCAL midnight;
// without it, the date is read as UTC midnight and can show up as the previous day.
function formatDay(date: string, index: number): string {
    if (index === 0) return 'Today';
    return new Date(`${date}T00:00`).toLocaleDateString(undefined, { weekday: 'short' });
}

// Route: "/city/:id"
const CityPage = observer(function CityPage() {
    // useParams reads the :id part of the URL. Its type is `string | undefined`.
    const { id } = useParams();
    const navigate = useNavigate();
    const { cities, removeCity } = useCities();
    const { weatherStore } = useStores();

    const city = cities.find((c) => c.id === id);

    // Hooks must run on every render in the same order, so this comes BEFORE the early return below.
    useEffect(() => {
        if (!city) return;
        if (!weatherStore.getWeather(city.id)) weatherStore.loadWeather(city);
        weatherStore.loadForecast(city);
    }, [weatherStore, city]);

    // Someone typed /city/123 by hand, or removed the city: there's nothing to show.
    if (!city) {
        return <NotFoundPage message="That city isn't on your dashboard." />;
    }

    const weather = weatherStore.getWeather(city.id);
    const forecast = weatherStore.getForecast(city.id);
    const forecastError = weatherStore.getForecastError(city.id);

    const handleRemove = () => {
        removeCity(city.id);
        navigate('/'); // navigating from code, not from a link the user clicked
    };

    return (
        <Stack spacing={3}>
            <Box>
                <Button component={Link} to="/" startIcon={<ArrowBackIcon />} sx={{ ml: -1 }}>
                    All cities
                </Button>
            </Box>

            {/* Current conditions */}
            <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ justifyContent: 'space-between' }}>
                    <Box>
                        <Typography variant="h4" component="h1">
                            {city.name}
                        </Typography>
                        {city.region && <Typography color="text.secondary">{city.region}</Typography>}

                        {weather ? (
                            <Stack direction="row" spacing={2} sx={{ mt: 3, alignItems: 'center' }}>
                                <WeatherIcon code={weather.weather_code} sx={{ fontSize: 72 }} />
                                <Box>
                                    <Typography variant="h2" component="p" sx={{ fontWeight: 300, lineHeight: 1 }}>
                                        {Math.round(weather.temperature_2m)}°F
                                    </Typography>
                                    <Typography variant="h6" component="p">
                                        {describeWeather(weather.weather_code)}
                                    </Typography>
                                </Box>
                            </Stack>
                        ) : (
                            <Skeleton width={240} height={96} sx={{ mt: 2 }} />
                        )}
                    </Box>

                    {weather && (
                        <Stack spacing={1.5} sx={{ justifyContent: 'center', color: 'text.secondary', minWidth: 180 }}>
                            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                <ThermostatIcon fontSize="small" />
                                <Typography>Feels like {Math.round(weather.apparent_temperature)}°F</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                <OpacityIcon fontSize="small" />
                                <Typography>Humidity {weather.relative_humidity_2m}%</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                <AirIcon fontSize="small" />
                                <Typography>Wind {Math.round(weather.wind_speed_10m)} mph</Typography>
                            </Stack>
                        </Stack>
                    )}
                </Stack>
            </Paper>

            {/* 7-day forecast */}
            <Box>
                <Typography variant="h6" component="h2" sx={{ mb: 1.5 }}>
                    7-day forecast
                </Typography>

                {forecastError && <Alert severity="error">{forecastError}</Alert>}

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', md: 'repeat(7, 1fr)' },
                        gap: 1.5,
                    }}
                >
                    {forecast
                        ? forecast.map((day, index) => (
                              <Paper key={day.date} variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                                  <Typography sx={{ fontWeight: 600 }}>{formatDay(day.date, index)}</Typography>
                                  <WeatherIcon code={day.weatherCode} sx={{ fontSize: 36, my: 1 }} />
                                  <Typography>
                                      <Box component="span" sx={{ fontWeight: 600 }}>{Math.round(day.high)}°</Box>{' '}
                                      <Box component="span" sx={{ color: 'text.secondary' }}>{Math.round(day.low)}°</Box>
                                  </Typography>
                                  <Stack
                                      direction="row"
                                      spacing={0.25}
                                      sx={{ justifyContent: 'center', alignItems: 'center', mt: 0.5, color: 'info.main' }}
                                  >
                                      <WaterDropIcon sx={{ fontSize: 14 }} />
                                      <Typography variant="caption">{day.precipitationChance}%</Typography>
                                  </Stack>
                              </Paper>
                          ))
                        : !forecastError &&
                          // Placeholders while the forecast loads.
                          Array.from({ length: 7 }, (_, i) => (
                              <Skeleton key={i} variant="rounded" height={140} />
                          ))}
                </Box>
            </Box>

            <Box>
                <Button color="error" startIcon={<DeleteOutlinedIcon />} onClick={handleRemove}>
                    Remove {city.name}
                </Button>
            </Box>
        </Stack>
    );
});

export default CityPage;
