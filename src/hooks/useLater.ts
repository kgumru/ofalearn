import { useCallback, useEffect, useRef } from "react";

/** setTimeout that is cancelled when the child leaves the page */
export function useLater() {
  const timers = useRef<number[]>([]);
  useEffect(() => () => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  return useCallback((fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); }, []);
}
