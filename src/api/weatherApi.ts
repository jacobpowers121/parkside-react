// Open-Meteo: free, no API key, works straight from the browser.
// Docs: https://open-meteo.com/en/docs

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// Settings shared by every request.
const UNITS = {
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    timezone: 'auto', // dates in the city's own time zone
};

// The shape of the JSON we get back (only the fields we ask for).
export type CurrentWeather = {
    time: string;
    temperature_2m: number;
    apparent_temperature: number; // "feels like"
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
};

type CurrentResponse = {
    current: CurrentWeather;
};

export async function fetchCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather> {
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
        ...UNITS,
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
        throw new Error(`Weather request failed: ${response.status}`);
    }

    const data: CurrentResponse = await response.json();
    return data.current;
}

// One day of the forecast, in the shape our components want.
export type DayForecast = {
    date: string; // "2026-12-08"
    weatherCode: number;
    high: number;
    low: number;
    precipitationChance: number; // 0-100
};

// The API sends the daily forecast as PARALLEL ARRAYS: daily.time[0] goes with
// daily.temperature_2m_max[0], and so on.
type DailyResponse = {
    daily: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        precipitation_probability_max: number[];
    };
};

export async function fetchDailyForecast(latitude: number, longitude: number): Promise<DayForecast[]> {
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
        forecast_days: '7',
        ...UNITS,
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
        throw new Error(`Forecast request failed: ${response.status}`);
    }

    const { daily }: DailyResponse = await response.json();

    // Zip the parallel arrays into one object per day, which is much easier to .map() over in JSX.
    return daily.time.map((date, i) => ({
        date,
        weatherCode: daily.weather_code[i],
        high: daily.temperature_2m_max[i],
        low: daily.temperature_2m_min[i],
        precipitationChance: daily.precipitation_probability_max[i],
    }));
}
