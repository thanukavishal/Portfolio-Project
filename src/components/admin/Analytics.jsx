import React, { useEffect, useState } from 'react';
import { request } from '../../api/portfolioApi';
const day = 86400000;
export default function Analytics({ projects }) {
  const [days, range] = useState(7),
    [data, set] = useState(null);
  useEffect(() => {
    request('/admin/analytics')
      .then(set)
      .catch(() => set(false));
  }, []);
  if (!data)
    return (
      <p>
        {data === false ? 'Unable to load analytics.' : 'Loading analytics…'}
      </p>
    );
  const dates = Array.from({ length: days }, (_, i) =>
    new Date(Date.now() - (days - i - 1) * day).toISOString().slice(0, 10),
  );
  const counts = dates.map(
    (date) => data.find((d) => d._id === date)?.counts || {},
  );
  const sum = (k) => counts.reduce((n, c) => n + (c[k] || 0), 0);
  const high = Math.max(1, ...counts.map((c) => c.view || 0));
  function breakdown(title, labels) {
    const max = Math.max(1, ...Object.keys(labels).map(sum));
    return (
      <section className="block-card">
        <h2>{title}</h2>
        {Object.entries(labels)
          .sort(([a], [b]) => sum(b) - sum(a))
          .map(([k, label]) => (
            <div key={k}>
              <div className="line">
                <span style={{ flex: 1 }}>{label}</span>
                {sum(k)}
              </div>
              <div className="meter">
                <i style={{ width: (100 * sum(k)) / max + '%' }} />
              </div>
            </div>
          ))}
      </section>
    );
  }
  return (
    <div className="reports">
      <div className="line">
        {[7, 30, 90].map((n) => (
          <button
            key={n}
            className={n === days ? 'active' : ''}
            onClick={() => range(n)}
          >
            {n} days
          </button>
        ))}
      </div>
      <div className="stats">
        {Object.entries({
          view: 'Home views',
          archive: 'Archive views',
          project: 'Project opens',
          contact: 'Contact opens',
          resume: 'Résumé clicks',
        }).map(([k, label]) => (
          <article className="block-card" key={k}>
            <small>{label}</small>
            <strong>{sum(k)}</strong>
          </article>
        ))}
      </div>
      <section className="block-card">
        <h2>Daily home views</h2>
        <div className="chart">
          {dates.map((d, i) => (
            <div
              key={d}
              title={d + ' · ' + (counts[i].view || 0) + ' views'}
              style={{
                height: Math.max(1, (100 * (counts[i].view || 0)) / high) + '%',
              }}
            />
          ))}
        </div>
        <div className="line" style={{ justifyContent: 'space-between' }}>
          <small>{dates[0]}</small>
          {!sum('view') && <small>No home views recorded</small>}
          <small>{dates.at(-1)}</small>
        </div>
      </section>
      <div className="report-grid">
        {breakdown('Devices', { desktop: 'Desktop', mobile: 'Mobile' })}
        {breakdown('Traffic sources', {
          direct: 'Direct or internal',
          social: 'Social',
          search: 'Search',
          other: 'Other websites',
        })}
        {breakdown(
          'Project opens',
          Object.fromEntries(projects.map((p) => ['p' + p._id, p.title])),
        )}
      </div>
      <small>
        UTC · Anonymous event counts, including repeat visits. Traffic sources
        and devices are based on home views. Previews and browsers requesting Do
        Not Track or Global Privacy Control are excluded.
      </small>
    </div>
  );
}
