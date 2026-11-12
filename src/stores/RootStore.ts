import { WeatherStore } from './WeatherStore.ts';

// One place that creates every store. Add new stores here as the app grows.
export class RootStore {
    weatherStore = new WeatherStore();
}
