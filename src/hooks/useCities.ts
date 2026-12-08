import { useOutletContext } from 'react-router';
import type { City } from '../types/City.ts';

// What <Layout> shares with every page through <Outlet context={...}>.
export type CitiesContext = {
    cities: City[];
    addCity: (city: City) => void;
    removeCity: (cityId: string) => void;
};

// Pages call this instead of useOutletContext directly, so the type lives in one place.
export function useCities(): CitiesContext {
    return useOutletContext<CitiesContext>();
}
