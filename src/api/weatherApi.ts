// Open-Meteo: free, no API key, works straight from the browser.
// Docs: https://open-meteo.com/en/docs

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// The shape of the JSON we get back (only the fields we ask for).
export type CurrentWeather = {
    time: string;
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
};

type ForecastResponse = {
    current: CurrentWeather;
};

export async function fetchCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather> {
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: 'temperature_2m,weather_code,wind_speed_10m',
        temperature_unit: 'fahrenheit',
        wind_speed_unit: 'mph',
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
        throw new Error(`Weather request failed: ${response.status}`);
    }

    const data: ForecastResponse = await response.json();
    return data.current;
}
