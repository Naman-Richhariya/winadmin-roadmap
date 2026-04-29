import { useState, useEffect, useCallback } from 'react';

const PREFIX = 'winadmin_';

export function useStorage<T>(key: string, initialValue: T) {
  const storageKey = PREFIX + key;

  const readFromStorage = useCallback((): T => {
    try {
      const item = localStorage.getItem(storageKey);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [storageKey, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readFromStorage);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const next = typeof value === 'function' ? (value as (p: T) => T)(prev) : value;
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // quota exceeded — fail silently
        }
        return next;
      });
    },
    [storageKey]
  );

  const removeValue = useCallback(() => {
    localStorage.removeItem(storageKey);
    setStoredValue(initialValue);
  }, [storageKey, initialValue]);

  // Sync across tabs
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === storageKey) {
        setStoredValue(readFromStorage());
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, [storageKey, readFromStorage]);

  return [storedValue, setValue, removeValue] as const;
}
