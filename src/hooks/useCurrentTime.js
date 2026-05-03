/**
 * Returns a Date object that updates every 30 seconds.
 * Used by every component that highlights the current activity.
 */

import { useState, useEffect } from 'react';

export const useCurrentTime = (intervalMs = 30000) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(interval);
  }, [intervalMs]);

  return now;
};
