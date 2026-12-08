import { makeAutoObservable, runInAction } from 'mobx';
import { fetchCurrentWeather, fetchDailyForecast, type CurrentWeather, type DayForecast } from '../api/weatherApi.ts';
import type { City } from '../types/City.ts';
import { describeWeather } from '../utils/describeWeather.ts';

export class WeatherStore {
    // Observable state, keyed by city id so every card has its own data.
    // (With a single `weather` field, every card would read and overwrite the same value.)
    weatherByCity = new Map<string, CurrentWeather>();
    errorByCity = new Map<string, string>();
    loadingCities = new Set<string>();

    // 7-day forecasts, loaded only when someone opens a city's detail page.
    forecastByCity = new Map<string, DayForecast[]>();
    forecastErrorByCity = new Map<string, string>();
    loadingForecasts = new Set<string>();

    constructor() {
        // Makes fields observable (Maps and Sets too), getters computed, and methods actions.
        makeAutoObservable(this);
    }

    getWeather(cityId: string): CurrentWeather | undefined {
        return this.weatherByCity.get(cityId);
    }

    getError(cityId: string): string | undefined {
        return this.errorByCity.get(cityId);
    }

    isLoading(cityId: string): boolean {
        return this.loadingCities.has(cityId);
    }

    getSummary(cityId: string): string {
        const weather = this.weatherByCity.get(cityId);
        if (!weather) return '';
        return `${describeWeather(weather.weather_code)}, ${Math.round(weather.temperature_2m)}°F, wind ${Math.round(weather.wind_speed_10m)} mph`;
    }

    // Action: the only place state changes.
    async loadWeather(city: City) {
        // Skip duplicate calls for the same city (StrictMode runs effects twice in dev).
        // Other cities can still load at the same time.
        if (this.loadingCities.has(city.id)) return;

        this.loadingCities.add(city.id);
        this.errorByCity.delete(city.id);

        try {
            const weather: CurrentWeather = await fetchCurrentWeather(city.latitude, city.longitude);
            // Code after an `await` is no longer inside the action, so wrap state changes in runInAction.
            runInAction(() => {
                this.weatherByCity.set(city.id, weather);
            });
        } catch (err) {
            runInAction(() => {
                this.errorByCity.set(city.id, err instanceof Error ? err.message : 'Something went wrong');
            });
        } finally {
            runInAction(() => {
                this.loadingCities.delete(city.id);
            });
        }
    }

    getForecast(cityId: string): DayForecast[] | undefined {
        return this.forecastByCity.get(cityId);
    }

    getForecastError(cityId: string): string | undefined {
        return this.forecastErrorByCity.get(cityId);
    }

    isForecastLoading(cityId: string): boolean {
        return this.loadingForecasts.has(cityId);
    }

    // Same pattern as loadWeather, for the 7-day forecast.
    async loadForecast(city: City) {
        if (this.loadingForecasts.has(city.id)) return;

        this.loadingForecasts.add(city.id);
        this.forecastErrorByCity.delete(city.id);

        try {
            const forecast = await fetchDailyForecast(city.latitude, city.longitude);
            runInAction(() => {
                this.forecastByCity.set(city.id, forecast);
            });
        } catch (err) {
            runInAction(() => {
                this.forecastErrorByCity.set(city.id, err instanceof Error ? err.message : 'Something went wrong');
            });
        } finally {
            runInAction(() => {
                this.loadingForecasts.delete(city.id);
            });
        }
    }

    // Forget a city's data when it's removed from the dashboard.
    removeCity(cityId: string) {
        this.weatherByCity.delete(cityId);
        this.errorByCity.delete(cityId);
        this.loadingCities.delete(cityId);
        this.forecastByCity.delete(cityId);
        this.forecastErrorByCity.delete(cityId);
        this.loadingForecasts.delete(cityId);
    }
}
