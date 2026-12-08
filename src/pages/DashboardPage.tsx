import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AddCityForm from '../components/AddCityForm.tsx';
import WeatherCard, { type WeatherCardProps } from '../components/WeatherCard.tsx';
import { useCities } from '../hooks/useCities.ts';

// Route: "/"
function DashboardPage() {
    const { cities, addCity, removeCity } = useCities();

    return (
        <Stack spacing={4}>
            <Box>
                <Typography variant="h4" component="h1">
                    Your cities
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
                    Current conditions, updated every 10 minutes. Click a city for its 7-day forecast.
                </Typography>
                <AddCityForm onAdd={addCity} />
            </Box>

            {cities.length === 0 ? (
                // Empty state: tell the user what to do instead of showing a blank page.
                <Paper variant="outlined" sx={{ p: 5, textAlign: 'center', color: 'text.secondary' }}>
                    <LocationOnIcon sx={{ fontSize: 40, mb: 1 }} />
                    <Typography>No cities yet. Add one above to get started.</Typography>
                </Paper>
            ) : (
                // CSS grid: 1 column on phones, 2 on tablets, 3 on wider screens.
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                        gap: 2,
                    }}
                >
                    {cities.map((city) => {
                        const weatherCardProps: WeatherCardProps = {
                            city,
                            onRemove: removeCity,
                        };
                        // `key` tells React which card is which between renders. Use a stable id, not the array index.
                        return <WeatherCard key={city.id} {...weatherCardProps} />;
                    })}
                </Box>
            )}
        </Stack>
    );
}

export default DashboardPage;
