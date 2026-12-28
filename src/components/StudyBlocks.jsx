import React, { useState } from 'react';
export const kinds = [
  'Heading',
  'Text',
  'Image',
  'Gallery',
  'Compare',
  'Video',
  'Architecture',
  'Technologies',
  'Results',
  'Timeline',
  'Code',
  'Link',
];
const safe = (url) =>
  /^(https?:\/\/|\/(?!\/))[^\s\\]+$/i.test(url) ? url : '';
function Comparison({ block }) {
  const [percent, set] = useState(50);
  return (
    <div className="study-compare">
      <img alt="Before" src={safe(block.url)} />
      <img
        alt="After"
        src={safe(block.second)}
        style={{ clipPath: 'inset(0 ' + (100 - percent) + '% 0 0)' }}
      />
      <input
        type="range"
        aria-label="Before and after"
        value={percent}
        onChange={(e) => set(e.target.value)}
      />
    </div>
  );
}
function Body({ block: b }) {
  const lines = (b.text || '').split('\n').filter(Boolean);
  switch (b.kind) {
    case 'Heading':
      return null;
    case 'Image':
    case 'Architecture':
      return (
        <figure>
          {safe(b.url) && <img src={b.url} alt={b.text || b.title || ''} />}
          <figcaption>{b.text}</figcaption>
        </figure>
      );
    case 'Video':
      return safe(b.url) && <video controls preload="metadata" src={b.url} />;
    case 'Link':
      return (
        safe(b.url) && (
          <a className="round" target="_blank" rel="noreferrer" href={b.url}>
            {b.text || 'Visit link'} ↗
          </a>
        )
      );
    case 'Compare':
      return safe(b.url) && safe(b.second) && <Comparison block={b} />;
    case 'Gallery':
      return (
        <div className="study-gallery">
          {lines.filter(safe).map((url, i) => (
            <img
              key={i}
              src={url}
              alt={(b.title || 'Gallery') + ' ' + (i + 1)}
            />
          ))}
        </div>
      );
    case 'Code':
      return (
        <pre>
          <code>{b.text}</code>
        </pre>
      );
    case 'Timeline':
    case 'Results':
    case 'Technologies':
      return (
        <ul>
          {lines.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      );
    default:
      return (
        <p>
          {(b.text || '')
            .split(/(\*\*[^*]+\*\*)/g)
            .map((part, i) =>
              i % 2 ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
            )}
        </p>
      );
  }
}
export default function StudyBlocks({ blocks }) {
  return blocks.map((b, i) => (
    <section className="study-block" key={i}>
      {b.title && <h3>{b.title}</h3>}
      <Body block={b} />
    </section>
  ));
}
