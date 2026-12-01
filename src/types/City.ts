// A city on the dashboard. `id` is what we use as the React `key` and the store's lookup key.
export type City = {
    id: string;
    name: string;
    region?: string;
    latitude: number;
    longitude: number;
};
