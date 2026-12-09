import { useEffect, useRef } from 'react';
import useGithubContributions from '../hooks/useGithubContributions.js';

const formatDay = (day) =>
  `${day.count} contribution${day.count === 1 ? '' : 's'} on ${new Date(`${day.date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

/** Real GitHub activity for the last year. Renders nothing if the data cannot be loaded. */
export default function ContributionGraph({ username }) {
  const { status, weeks, total } = useGithubContributions(username);
  const scroller = useRef(null);

  // Start scrolled to the most recent weeks on narrow screens.
  useEffect(() => {
    if (status === 'ready' && scroller.current) {
      scroller.current.scrollLeft = scroller.current.scrollWidth;
    }
  }, [status]);

  if (status === 'error') return null;

  return (
    <figure className="activity" aria-label="GitHub contribution activity for the last year">
      <div className="activity-scroll" ref={scroller}>
        <div className={status === 'loading' ? 'activity-grid is-loading' : 'activity-grid'}>
          {status === 'loading'
            ? Array.from({ length: 53 * 7 }, (_, i) => <span key={i} className="cell" data-level="0" />)
            : weeks.map((week, w) =>
                week.map((day, d) =>
                  day ? (
                    <span key={day.date} className="cell" data-level={day.level} title={formatDay(day)} />
                  ) : (
                    <span key={`pad-${w}-${d}`} className="cell is-empty" />
                  ),
                ),
              )}
        </div>
      </div>
      <figcaption className="activity-caption">
        <span>
          {status === 'ready'
            ? `${total.toLocaleString('en-US')} contributions on GitHub in the last year`
            : 'Loading GitHub activity'}
        </span>
        <span className="activity-legend" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((level) => <span key={level} className="cell" data-level={level} />)}
          More
        </span>
      </figcaption>
    </figure>
  );
}
