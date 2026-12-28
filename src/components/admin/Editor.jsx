import { History, Preview } from './Preview';
import Blocks, { convert } from './Blocks';
import React, { useRef, useState, useEffect } from 'react';
import { X, Plus, Upload, Check } from 'lucide-react';
import { API_BASE, request } from '../../api/portfolioApi';
import { types, clean } from './content';

export function Dialog({ children, close, label }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={label}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      {children}
    </dialog>
  );
}

const mediaUrl = (m) => API_BASE + '/media/' + m._id;
async function upload(file) {
  if (
    !file ||
    !['image/jpeg', 'image/webp', 'image/png'].includes(file.type) ||
    file.size > 15000000
  )
    throw Error('Choose a JPEG, PNG or WebP up to 15 MB.');
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const body = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/webp', 0.88),
  );
  if (!body || body.size > 3145728)
    throw Error(
      'Image is too large after compression. Choose a smaller image.',
    );
  return request('/media?name=' + encodeURIComponent(file.name), {
    method: 'POST',
    body,
    headers: { 'Content-Type': body.type },
  });
}

export function Library({ value, pick }) {
  const [items, set] = useState([]),
    [error, fail] = useState(''),
    [busy, wait] = useState(false);
  useEffect(() => {
    request('/media')
      .then(set)
      .catch((e) => fail(e.message));
  }, []);
  async function add(files) {
    if (busy) return;
    wait(true);
    fail('');
    try {
      for (const file of files) {
        const m = await upload(file);
        set((old) => [m, ...old]);
        pick?.(mediaUrl(m));
      }
    } catch (e) {
      fail(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <div className="library">
      {pick && (
        <label>
          Image URL
          <input
            value={value || ''}
            onChange={(e) => pick(e.target.value)}
            placeholder="https://…"
          />
        </label>
      )}
      {value && <img className="chosen" src={value} alt="Selected image" />}
      <label
        className="drop"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
      >
        <Upload />
        {busy ? 'Uploading…' : 'Drop images here or browse'}
        <small>JPEG, PNG or WebP · Public by URL after upload</small>
        <input
          disabled={busy}
          type="file"
          className="sr-only"
          multiple={!pick}
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            add(Array.from(e.target.files));
            e.target.value = '';
          }}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="assets">
        {items.map((m) => (
          <button
            type="button"
            key={m._id}
            onClick={async () => {
              if (pick) pick(mediaUrl(m));
              else
                try {
                  await navigator.clipboard.writeText(
                    new URL(mediaUrl(m), location.href).href,
                  );
                  fail('URL copied');
                } catch {
                  window.prompt('Copy URL', mediaUrl(m));
                }
            }}
          >
            <img src={mediaUrl(m)} loading="lazy" alt="" />
            <span>{m.name}</span>
            <small>{pick ? 'Select' : 'Copy URL'}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function Tags({ value = [], change }) {
  const [text, set] = useState('');
  function commit() {
    if (text.trim())
      change([
        ...new Set([
          ...value,
          ...text
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
        ]),
      ]);
    set('');
  }
  return (
    <div className="chips">
      {value.map((t, i) => (
        <button
          key={i}
          type="button"
          onClick={() => change(value.filter((_, j) => i !== j))}
        >
          {t}
          <X />
        </button>
      ))}
      <input
        placeholder="Type and press Enter"
        value={text}
        onChange={(e) => set(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (['Enter', ','].includes(e.key)) {
            e.preventDefault();
            commit();
          }
        }}
      />
    </div>
  );
}
const names = {
  githubUrl: 'GitHub URL',
  liveUrl: 'Live demo URL',
  theProblem: 'Problem',
  theSolution: 'Solution',
  myContribution: 'My contribution',
  keyFeatures: 'Key features',
  result: 'Result / outcome',
};
const study = [
  'overview',
  'theProblem',
  'theSolution',
  'myContribution',
  'technologies',
  'architecture',
  'keyFeatures',
  'challenges',
  'result',
];
export default function Editor({ kind, item, close, save, busy, error }) {
  const spec = types[kind];
  const [data, set] = useState(() => ({ status: 'draft', ...clean(item) }));
  const [tab, open] = useState('Overview'),
    [dirty, mark] = useState(false),
    [warning, warn] = useState(''),
    [discard, ask] = useState(false);
  const project = kind === 'projects';
  const [restoring, restored] = useState(false);
  const tabs = [
    'Overview',
    ...(spec.image ? ['Media'] : []),
    ...(project ? ['Case study', 'Links'] : []),
    'Publishing',
    'Preview',
    ...(item._id ? ['History'] : []),
  ];
  const exit = () => (dirty ? ask(true) : close());
  useEffect(() => {
    if (!dirty) return;
    const guard = (e) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirty]);
  function patch(k, v) {
    mark(true);
    warn('');
    set((old) => ({ ...old, [k]: v }));
  }
  function submit(status) {
    const missing = spec.required.filter((k) => !data[k]?.trim());
    if (missing.length) {
      open('Overview');
      return warn('Required: ' + missing.join(', '));
    }
    if (
      [data.githubUrl, data.liveUrl].some(
        (v) => v && !/^https?:\/\/[^\s]+$/i.test(v),
      )
    ) {
      open('Links');
      return warn('Links must start with http:// or https://');
    }
    save({ ...data, status }, restoring);
  }
  function field(k) {
    const nested = tab === 'Case study';
    const val = (nested ? data.caseStudy : data)?.[k];
    const change = (v) =>
      nested ? patch('caseStudy', { ...data.caseStudy, [k]: v }) : patch(k, v);
    const title = names[k] || k.charAt(0).toUpperCase() + k.slice(1);
    const props = {
      value: val ?? '',
      onChange: (e) => change(e.target.value),
      'aria-label': title,
    };
    let control = <input {...props} />;
    if (['tags', 'technologies'].includes(k))
      control = <Tags value={val} change={change} />;
    else if (k === 'rating')
      control = (
        <select {...props} value={val ?? 5}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      );
    else if (['myContribution', 'keyFeatures', 'architecture'].includes(k)) {
      const rows = val || [];
      control = (
        <>
          {rows.map((row, i) => (
            <div className="line" key={i}>
              {(k === 'architecture' ? ['label', 'detail'] : ['']).map(
                (key) => (
                  <input
                    key={key}
                    placeholder={key || title}
                    value={key ? row[key] || '' : row}
                    onChange={(e) =>
                      change(
                        rows.map((r, j) =>
                          i !== j
                            ? r
                            : key
                              ? { ...row, [key]: e.target.value }
                              : e.target.value,
                        ),
                      )
                    }
                  />
                ),
              )}
              <button
                aria-label="Remove row"
                onClick={() => change(rows.filter((_, j) => j !== i))}
              >
                <X />
              </button>
            </div>
          ))}
          <button
            onClick={() =>
              change([
                ...rows,
                k === 'architecture' ? { label: '', detail: '' } : '',
              ])
            }
          >
            <Plus />
            Add row
          </button>
        </>
      );
    } else if (nested || ['description', 'quote'].includes(k))
      control = <textarea {...props} rows={4} />;
    return (
      <div className="field" key={k}>
        {title}
        {spec.required.includes(k) ? ' *' : ''}
        {control}
      </div>
    );
  }
  return (
    <Dialog label={spec.single + ' editor'} close={exit}>
      <header>
        <h2>
          {item._id ? 'Edit' : 'New'} {spec.single}
        </h2>
        <button aria-label="Close editor" onClick={exit}>
          <X />
        </button>
      </header>
      <nav>
        {tabs.map((t) => (
          <button
            className={tab === t ? 'active' : ''}
            key={t}
            onClick={() => open(t)}
          >
            {t}
          </button>
        ))}
      </nav>
      <div className="editbody" key={tab}>
        {tab === 'Overview' && spec.fields.map(field)}
        {tab === 'Media' && (
          <>
            <p>
              {kind === 'services'
                ? 'Mockup for internal reference. Public services use wireframe illustrations.'
                : 'Choose an image or paste its URL.'}
            </p>
            <Library
              pick={(url) => patch(spec.image, url)}
              value={data[spec.image]}
            />
          </>
        )}
        {tab === 'History' && (
          <History
            path={kind + '/' + item._id}
            restore={(values) => {
              restored(true);
              mark(true);
              set({
                ...values,
                status:
                  values.status === 'trash'
                    ? 'draft'
                    : values.status || 'published',
              });
              open('Overview');
            }}
          />
        )}
        {tab === 'Preview' && (
          <Preview
            draft={
              project
                ? { project: data }
                : { kind, item: { ...data, _id: item._id || 'preview' } }
            }
            close={() => open('Overview')}
          />
        )}
        {tab === 'Case study' && (
          <>
            <div className="line">
              <button
                className={!data.customStudy ? 'active' : ''}
                onClick={() => patch('customStudy', false)}
              >
                Classic
              </button>
              <button
                className={data.customStudy ? 'active' : ''}
                onClick={() => {
                  if (!data.blocks?.length && !data.customStudy)
                    patch('blocks', convert(data.caseStudy));
                  patch('customStudy', true);
                }}
              >
                Block builder
              </button>
            </div>
            {data.customStudy ? (
              <>
                <p>
                  Blocks replace the classic sections in the project dialog. The
                  original fields stay available under Classic. Copy image URLs
                  from Media library.
                </p>
                <Blocks
                  blocks={data.blocks}
                  change={(v) => patch('blocks', v)}
                />
              </>
            ) : (
              study.map(field)
            )}
          </>
        )}
        {tab === 'Links' && ['githubUrl', 'liveUrl'].map(field)}
        {tab === 'Publishing' && (
          <>
            <label>
              Visibility
              <select
                value={data.status}
                onChange={(e) => patch('status', e.target.value)}
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </label>
            {project && (
              <label className="line">
                <input
                  type="checkbox"
                  checked={!!data.featured}
                  onChange={(e) => patch('featured', e.target.checked)}
                />
                Feature on homepage when published
              </label>
            )}
            <p>
              Only published entries appear on your site. Moving an existing
              entry to drafts hides it immediately on save.
            </p>
          </>
        )}
      </div>
      {(warning || error) && <p role="alert">{warning || error}</p>}
      <footer>
        <small>{dirty ? 'Unsaved changes' : data.status}</small>
        {data.status !== 'published' && (
          <button disabled={busy} onClick={() => submit(data.status)}>
            Save {data.status === 'draft' ? 'draft' : 'as archived'}
          </button>
        )}
        <button
          className="primary"
          disabled={busy}
          onClick={() => submit('published')}
        >
          <Check />
          {data.status === 'published' ? 'Save changes' : 'Publish'}
        </button>
      </footer>
      {discard && (
        <Dialog label="Discard changes" close={() => ask(false)}>
          <header>Discard unsaved changes?</header>
          <footer>
            <button onClick={() => ask(false)}>Keep editing</button>
            <button onClick={close}>Discard</button>
          </footer>
        </Dialog>
      )}
    </Dialog>
  );
}
