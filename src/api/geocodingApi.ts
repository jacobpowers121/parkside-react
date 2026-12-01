// Open-Meteo geocoding: turns a city name into coordinates. Free, no API key.
// Docs: https://open-meteo.com/en/docs/geocoding-api

import type { City } from '../types/City.ts';

const BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';

// One match from the API (only the fields we use).
type GeocodingResult = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    admin1?: string; // state / province / region
};

// When nothing matches, the API leaves `results` out entirely, so it's optional.
type GeocodingResponse = {
    results?: GeocodingResult[];
};

// Returns the best match for `name`, or null if the city wasn't found.
export async function searchCity(name: string): Promise<City | null> {
    const params = new URLSearchParams({
        name,
        count: '1',
        language: 'en',
        format: 'json',
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
        throw new Error(`City search failed: ${response.status}`);
    }

    const data: GeocodingResponse = await response.json();
    const match = data.results?.[0];

    if (!match) return null;

    return {
        id: String(match.id),
        name: match.name,
        region: match.admin1 ?? match.country,
        latitude: match.latitude,
        longitude: match.longitude,
    };
}
