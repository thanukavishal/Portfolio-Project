import React, { useState } from 'react';
import { Plus, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';
import { kinds } from '../StudyBlocks';
export function convert(study = {}) {
  return Object.entries({
    Overview: study.overview,
    'The problem': study.theProblem,
    'The solution': study.theSolution,
    'My contribution': study.myContribution,
    Technologies: study.technologies,
    Architecture: study.architecture,
    'Key features': study.keyFeatures,
    Challenges: study.challenges,
    Result: study.result,
  })
    .filter(([, v]) => v?.length)
    .map(([title, v]) => ({
      kind: title === 'Technologies' ? 'Technologies' : 'Text',
      title,
      text: Array.isArray(v)
        ? v
            .map((a) =>
              typeof a === 'string' ? a : [a.label, a.detail].join(' — '),
            )
            .join('\n')
        : v,
    }));
}
export default function Blocks({ blocks = [], change }) {
  const [kind, choose] = useState('Text');
  function move(i, j) {
    if (i < 0 || j < 0 || j >= blocks.length || i >= blocks.length) return;
    const list = [...blocks];
    list.splice(j, 0, list.splice(i, 1)[0]);
    change(list);
  }
  return (
    <>
      {blocks.map((b, i) => {
        const field = (key, label, multi = false) => {
          const Control = multi ? 'textarea' : 'input';
          return (
            <label>
              {label}
              <Control
                rows={4}
                value={b[key] || ''}
                onChange={(e) =>
                  change(
                    blocks.map((a, j) =>
                      i === j ? { ...a, [key]: e.target.value } : a,
                    ),
                  )
                }
              />
            </label>
          );
        };
        return (
          <div
            className="block-card"
            key={i}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const from = e.dataTransfer.getData('studio/block');
              if (from) move(+from, i);
            }}
          >
            <div className="line">
              <strong
                draggable
                style={{ cursor: 'grab', flex: 1 }}
                onDragStart={(e) =>
                  e.dataTransfer.setData('studio/block', String(i))
                }
              >
                ⠿　{i + 1}　{b.kind}
              </strong>
              <button
                title="Move up"
                disabled={!i}
                onClick={() => move(i, i - 1)}
              >
                <ArrowUp />
              </button>
              <button
                title="Move down"
                disabled={i === blocks.length - 1}
                onClick={() => move(i, i + 1)}
              >
                <ArrowDown />
              </button>
              <button
                title="Remove block"
                onClick={() => change(blocks.filter((_, j) => i !== j))}
              >
                <Trash2 />
              </button>
            </div>
            {field('title', 'Heading')}
            {['Image', 'Video', 'Architecture', 'Link', 'Compare'].includes(
              b.kind,
            ) &&
              field(
                'url',
                b.kind === 'Compare'
                  ? 'Before image URL'
                  : b.kind === 'Video'
                    ? 'Direct video URL'
                    : 'URL',
              )}
            {b.kind === 'Compare' && field('second', 'After image URL')}
            {!['Heading', 'Compare', 'Video'].includes(b.kind) &&
              field(
                'text',
                {
                  Text: 'Text · **bold**',
                  Image: 'Caption',
                  Architecture: 'Caption',
                  Gallery: 'Image URLs · one per line',
                  Link: 'Button text',
                  Code: 'Code',
                }[b.kind] || 'Items · one per line',
                true,
              )}
          </div>
        );
      })}
      <div className="line">
        <select
          aria-label="Block type"
          value={kind}
          onChange={(e) => choose(e.target.value)}
        >
          {kinds.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <button
          className="primary"
          onClick={() => change([...blocks, { kind }])}
        >
          <Plus />
          Add block
        </button>
      </div>
    </>
  );
}
