import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { request } from '../../api/portfolioApi';
export function Preview({ draft, close }) {
  const frame = useRef(null);
  const [mobile, toggle] = useState(false);
  const [width, resize] = useState(400);
  const viewport = mobile ? 390 : 1280;
  useEffect(() => {
    const target = frame.current;
    const observer = new ResizeObserver(([e]) => resize(e.contentRect.width));
    observer.observe(target.parentNode);
    function send() {
      target.contentWindow?.postMessage({ studio: draft }, location.origin);
    }
    function receive(e) {
      if (e.origin !== location.origin || e.source !== target.contentWindow)
        return;
      if (e.data === 'studio-ready') send();
      if (e.data === 'close-study') close?.();
    }
    window.addEventListener('message', receive);
    send();
    target.onload = send;
    return () => {
      observer.disconnect();
      window.removeEventListener('message', receive);
    };
  }, [draft, close]);
  const scale = Math.min(1, width / viewport);
  return (
    <div className="frame-panel">
      <div className="line">
        <small style={{ flex: 1 }}>Live preview</small>
        <button
          className={!mobile ? 'active' : ''}
          onClick={() => toggle(false)}
        >
          <Monitor />
          Desktop
        </button>
        <button className={mobile ? 'active' : ''} onClick={() => toggle(true)}>
          <Smartphone />
          Mobile
        </button>
      </div>
      <div
        className="frame-box"
        style={{
          height: mobile
            ? Math.min(650, 844 * scale)
            : Math.max(420, 800 * scale),
        }}
      >
        <iframe
          ref={frame}
          title="Live preview"
          src="/?studio=1"
          style={{
            width: viewport,
            height: mobile
              ? Math.min(844, 650 / scale)
              : Math.max(800, 420 / scale),
            transform: 'scale(' + scale + ')',
          }}
        />
      </div>
    </div>
  );
}
export function History({ path, restore }) {
  const [items, set] = useState(null);
  useEffect(() => {
    request('/admin/' + path + '/history')
      .then(set)
      .catch(() => set(false));
  }, [path]);
  if (!items?.length)
    return (
      <p>
        {items === null
          ? 'Loading…'
          : items === false
            ? 'Could not load history.'
            : 'No earlier versions yet.'}
      </p>
    );
  return (
    <>
      <p>
        Last 20 versions. Loading a version replaces unsaved edits here. Review
        and save to apply it.
      </p>
      {items
        .slice()
        .reverse()
        .map(({ date, values }, i) => (
          <div className="block-card" key={date + i}>
            <div className="line">
              <strong style={{ flex: 1 }}>
                {new Date(date).toLocaleString()}
              </strong>
              <button onClick={() => restore(values)}>Load version</button>
            </div>
            <small>
              {values.title ||
                values.name ||
                values.author ||
                values.organization}
              　{values.status}
            </small>
            <details>
              <summary>Inspect version</summary>
              <pre>{JSON.stringify(values, null, 2)}</pre>
            </details>
          </div>
        ))}
    </>
  );
}
