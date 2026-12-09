import { useEffect, useState } from 'react';

const API = 'https://github-contributions-api.jogruber.de/v4';

/**
 * Loads the public contribution calendar for a GitHub user.
 * status: 'loading' | 'ready' | 'error'. On error the UI hides the element
 * rather than inventing data.
 */
export default function useGithubContributions(username) {
  const [state, setState] = useState({ status: 'loading', weeks: [], total: 0 });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API}/${username}?y=last`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const days = Array.isArray(data.contributions) ? data.contributions : [];
        if (!days.length) throw new Error('No contribution data');

        // Group days into weeks (columns), Sunday first, padding the first week.
        const weeks = [];
        let week = new Array(new Date(`${days[0].date}T00:00:00`).getDay()).fill(null);
        days.forEach((day) => {
          week.push(day);
          if (week.length === 7) {
            weeks.push(week);
            week = [];
          }
        });
        if (week.length) weeks.push(week);

        const total = Object.values(data.total || {}).reduce((sum, n) => sum + n, 0);
        setState({ status: 'ready', weeks, total });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', weeks: [], total: 0 });
      });

    return () => controller.abort();
  }, [username]);

  return state;
}
