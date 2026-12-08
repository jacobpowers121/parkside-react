import { useState, type FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { searchCity } from '../api/geocodingApi.ts';
import type { City } from '../types/City.ts';

type AddCityFormProps = {
    onAdd: (city: City) => void;
};

function AddCityForm({ onAdd }: AddCityFormProps) {
    // Controlled input: React state is the single source of truth for what's in the text box.
    const [cityName, setCityName] = useState<string>('');
    const [isSearching, setIsSearching] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Runs on button click AND when the user presses Enter, because it's a form submit.
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // stop the browser from reloading the page

        const name = cityName.trim();
        if (!name) return;

        setIsSearching(true);
        setError(null);

        try {
            // Step 1 of 2: city name -> coordinates. (The WeatherCard does step 2: coordinates -> weather.)
            const city: City | null = await searchCity(name);

            if (!city) {
                setError(`Couldn't find a city called "${name}"`);
                return;
            }

            onAdd(city);
            setCityName(''); // clear the box after adding
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <Stack component="form" onSubmit={handleSubmit} spacing={1} sx={{ width: '100%', maxWidth: 520 }}>
            <Stack direction="row" spacing={1}>
                <TextField
                    placeholder="Add a city, e.g. Denver"
                    aria-label="City"
                    size="small"
                    value={cityName}
                    onChange={(event) => setCityName(event.target.value)}
                    disabled={isSearching}
                    sx={{ flexGrow: 1, '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }}
                    // slotProps passes props to the parts inside TextField; here, an icon at the start of the input.
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />
                <Button
                    type="submit"
                    variant="contained"
                    disableElevation
                    startIcon={<AddIcon />}
                    disabled={isSearching || !cityName.trim()}
                >
                    {isSearching ? 'Adding…' : 'Add'}
                </Button>
            </Stack>
            {error && <Alert severity="warning">{error}</Alert>}
        </Stack>
    );
}

export default AddCityForm;
