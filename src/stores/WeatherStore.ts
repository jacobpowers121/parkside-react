import { makeAutoObservable, runInAction } from 'mobx';
import { fetchCurrentWeather, type CurrentWeather } from '../api/weatherApi.ts';

export class WeatherStore {
    // Observable state: any observer component that reads these re-renders when they change.
    weather: CurrentWeather | null = null;
    isLoading: boolean = false;
    error: string | null = null;

    constructor() {
        // Makes fields observable, getters computed, and methods actions.
        makeAutoObservable(this);   
    }

    // Computed value: derived from state, cached until `weather` changes.
    get summary(): string {
        if (!this.weather) return '';
        return `${Math.round(this.weather.temperature_2m)}°F, wind ${Math.round(this.weather.wind_speed_10m)} mph`;
    }

    // Action: the only place state changes.
    async loadWeather(latitude: number, longitude: number) {
        if (this.isLoading) return; // skip duplicate calls (StrictMode runs effects twice in dev)

        this.isLoading = true;
        this.error = null;

        try {
            const weather = await fetchCurrentWeather(latitude, longitude);
            // Code after an `await` is no longer inside the action, so wrap state changes in runInAction.
            runInAction(() => {
                this.weather = weather;
            });
        } catch (err) {
            runInAction(() => {
                this.error = err instanceof Error ? err.message : 'Something went wrong';
            });
        } finally {
            runInAction(() => {
                this.isLoading = false;
            });
        }
    }
}
