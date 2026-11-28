import { useEffect, useState } from "react";
/**
 * Small localStorage-backed state hook.
 * Reads after mount so server rendering and hydration stay in sync.
 */
export function useLocalState(key, initial) {
    const [value, setValue] = useState(initial);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(key);
            if (raw !== null)
                setValue(JSON.parse(raw));
        }
        catch {
            /* ignore corrupt data */
        }
        setLoaded(true);
    }, [key]);
    useEffect(() => {
        if (!loaded)
            return;
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        }
        catch {
            /* storage full or unavailable */
        }
    }, [key, value, loaded]);
    return [value, setValue, loaded];
}
