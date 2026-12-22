import { useEffect, useState } from 'react'

/** Saves preferences locally, with a graceful fallback if storage is unavailable. */
export default function useStoredState<T>(key: string, initial: T, valid: (value: unknown) => value is T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw)
        if (valid(parsed)) return parsed
      }
    } catch { /* Private browsing or unavailable storage. */ }
    return initial
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Still usable in memory. */ }
  }, [key, value])
  return [value, setValue] as const
}
