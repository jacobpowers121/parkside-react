import { Link, NavLink, Outlet } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThemeToggle from './ThemeToggle.tsx';
import { useLocalStorage } from '../hooks/useLocalStorage.ts';
import type { CitiesContext } from '../hooks/useCities.ts';
import { useStores } from '../stores/StoreContext.tsx';
import type { City } from '../types/City.ts';

// Cities shown the first time the app loads. The ids are Open-Meteo geocoding ids, so
// searching "Chicago" in the form finds the same id and won't add a duplicate.
const initialCities: City[] = [
    { id: '4887398', name: 'Chicago', region: 'Illinois', latitude: 41.85, longitude: -87.65 },
    { id: '5128581', name: 'New York', region: 'New York', latitude: 40.71, longitude: -74.01 },
];

// NavLink adds an `active` class when its route matches the URL; we style that class.
const navButtonSx = {
    color: 'text.secondary',
    fontWeight: 600,
    minWidth: 0,
    px: { xs: 1, sm: 1.5 },
    '&.active': { color: 'primary.main', bgcolor: 'action.selected' },
};

// The shell around every page: app bar on top, the current page in <Outlet /> below.
function Layout() {
    const { weatherStore } = useStores();

    // The city list lives here, ABOVE the routes, so every page sees the same list.
    const [cities, setCities] = useLocalStorage<City[]>('cities', initialCities);

    const citiesContext: CitiesContext = {
        cities,
        addCity: (city) =>
            setCities((current) => (current.some((c) => c.id === city.id) ? current : [city, ...current])),
        removeCity: (cityId) => {
            setCities((current) => current.filter((c) => c.id !== cityId));
            weatherStore.removeCity(cityId);
        },
    };

    return (
        <Box sx={{ minHeight: '100vh' }}>
            <AppBar
                position="sticky"
                elevation={0}
                color="inherit"
                sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}
            >
                <Container maxWidth="md">
                    <Toolbar disableGutters sx={{ gap: { xs: 0.5, sm: 1 } }}>
                        {/* Link: changes the URL without reloading the page (an <a href> would reload). */}
                        <Box
                            component={Link}
                            to="/"
                            sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'inherit', textDecoration: 'none', mr: { xs: 0.5, sm: 2 } }}
                        >
                            <WbSunnyIcon sx={{ color: '#f5a623' }} />
                            {/* On phones, hide the word "Weather" to leave room for the nav and theme toggle. */}
                            <Typography variant="h6" component="span" sx={{ fontWeight: 700, display: { xs: 'none', sm: 'inline' } }}>
                                Weather
                            </Typography>
                        </Box>

                        {/* `end` makes "/" active only on the exact home page, not on every page under it. */}
                        <Button component={NavLink} to="/" end sx={navButtonSx}>
                            Dashboard
                        </Button>
                        <Button component={NavLink} to="/playground" sx={navButtonSx}>
                            Playground
                        </Button>

                        <Box sx={{ flexGrow: 1 }} />
                        <ThemeToggle />
                    </Toolbar>
                </Container>
            </AppBar>

            <Container maxWidth="md" component="main" sx={{ py: { xs: 3, sm: 5 } }}>
                {/* The matching child route renders here, and receives the city list via context. */}
                <Outlet context={citiesContext} />
            </Container>
        </Box>
    );
}

export default Layout;
