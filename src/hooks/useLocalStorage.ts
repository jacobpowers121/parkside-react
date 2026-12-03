import { useEffect, useState } from 'react';

// A custom hook: a function whose name starts with `use` and that calls other hooks.
// Works like useState, but the value survives a page reload.
//
// <T> is a generic: the caller picks the type, e.g. useLocalStorage<City[]>('cities', []).
export function useLocalStorage<T>(key: string, initialValue: T) {
    // Lazy initial state: this function runs only on the FIRST render, not every render.
    const [value, setValue] = useState<T>(() => {
        try {
            const stored = localStorage.getItem(key);
            // JSON.parse returns `any`. TypeScript can't check what was saved, so we trust it's a T.
            return stored !== null ? (JSON.parse(stored) as T) : initialValue;
        } catch {
            // Bad JSON or storage blocked (e.g. some private-browsing modes): fall back.
            return initialValue;
        }
    });

    // Save whenever the value changes. The dependency array controls WHEN the effect runs:
    //   no array -> after every render
    //   []       -> once, after the first render
    //   [value]  -> after the first render and whenever `value` changes
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Storage full or blocked: the app still works, it just won't remember.
        }
    }, [key, value]);

    // `as const` makes this a fixed [value, setter] pair, like useState returns.
    return [value, setValue] as const;
}
