import Settings from './admin/Website';
import Analytics from './admin/Analytics';
import { ChartColumn } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ChevronsLeft,
  Sun,
  Moon,
  Layers,
  Star,
  Plus,
  LayoutDashboard,
  Image as Photo,
  Trash2,
  LogOut,
  Search,
  List,
  LayoutGrid,
  Pencil,
  Copy,
  GripVertical,
  ArrowLeft,
  Archive,
  Undo2,
  FilePenLine,
  Globe,
  Check,
  Menu,
} from 'lucide-react';
import { api, getAuthToken, setAuthToken, request } from '../api/portfolioApi';
import Editor, { Library, Dialog } from './admin/Editor';
import {
  types,
  titleOf,
  idOf,
  liveFeature,
  clean,
  json,
} from './admin/content';
import './admin/studio-admin.css';

const entries = Object.entries(types);
const nav = {
  overview: { label: 'Overview', icon: LayoutDashboard },
  analytics: { label: 'Analytics', icon: ChartColumn },
  ...types,
  website: { label: 'Website & SEO', icon: Globe },
  featured: { label: 'Featured', icon: Star },
  media: { label: 'Media library', icon: Photo },
  trash: { label: 'Trash', icon: Trash2 },
};
const Logo = () => (
  <div className="brand">
    <img src="/assets/Thanuka_Vishal_logo_transparent.png" alt="TV" />{' '}
    <strong>TV Studio</strong>
  </div>
);
function Icon({ icon: Symbol, title, ...props }) {
  return (
    <button title={title} aria-label={title} {...props}>
      <Symbol />
    </button>
  );
}
function Thumb({ item, kind }) {
  const url = item[types[kind].image];
  const Symbol = types[kind].icon;
  return (
    <div className="thumb">{url ? <img src={url} alt="" /> : <Symbol />}</div>
  );
}
export default function AdminDashboard() {
  const [auth, login] = useState(getAuthToken() ? 'checking' : 'out'),
    [error, fail] = useState('');
  const [light, theme] = useState(localStorage.getItem('tv-theme') === 'light');
  function logout() {
    setAuthToken(null);
    login('out');
  }
  useEffect(() => {
    let active = true;
    const expired = () => {
      fail('Please sign in again.');
      logout();
    };
    window.addEventListener('studio-expired', expired);
    if (getAuthToken())
      api
        .verifyAuth()
        .then(() => {
          if (active) login('in');
        })
        .catch(() => {
          if (active) logout();
        });
    return () => {
      active = false;
      window.removeEventListener('studio-expired', expired);
    };
  }, []);
  async function submit(e) {
    e.preventDefault();
    try {
      const { token } = await api.login(e.target.password.value);
      setAuthToken(token);
      login('in');
      fail('');
    } catch (e) {
      fail(e.message);
    }
  }
  return (
    <div className={'tv' + (light ? ' light' : '')}>
      {auth === 'in' ? (
        <Workspace
          logout={logout}
          light={light}
          toggle={() => {
            theme(!light);
            localStorage.setItem('tv-theme', light ? 'dark' : 'light');
          }}
        />
      ) : (
        <main className="signin">
          <form onSubmit={submit}>
            <Logo />
            <h1>Welcome back</h1>
            {auth === 'checking' ? (
              'Checking session…'
            ) : (
              <>
                <label>
                  Admin password
                  <input
                    type="password"
                    name="password"
                    required
                    autoComplete="current-password"
                  />
                </label>
                {error && <p role="alert">{error}</p>}
                <button className="primary">
                  Open studio <ArrowRight />
                </button>
              </>
            )}
            <a href="/">
              View portfolio <ArrowUpRight />
            </a>
          </form>
        </main>
      )}
    </div>
  );
}

function Workspace({ logout, light, toggle }) {
  const [data, set] = useState({}),
    [page, change] = useState('overview'),
    [compact, collapse] = useState(false),
    [mobile, menu] = useState(false);
  const [edit, editor] = useState(null),
    [busy, wait] = useState(false),
    [error, fail] = useState(''),
    [toast, notify] = useState('');
  const [query, search] = useState(''),
    [status, filter] = useState(''),
    [category, choose] = useState(''),
    [grid, layout] = useState(false);
  const [selected, select] = useState([]),
    [remove, confirm] = useState(null);
  const load = async (k) => {
    const rows = await request('/admin/' + k);
    if (!Array.isArray(rows)) throw Error('Studio API unavailable');
    set((old) => ({ ...old, [k]: rows }));
  };
  const refresh = () => {
    fail('');
    entries.forEach(([k]) => load(k).catch((e) => fail(e.message)));
  };
  useEffect(refresh, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => notify(''), 3000);
    return () => clearTimeout(t);
  }, [toast]);
  const [unsaved, dirty] = useState(false);
  useEffect(() => {
    if (!unsaved) return;
    const guard = (e) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [unsaved]);
  function go(k) {
    if (
      k !== page &&
      unsaved &&
      !window.confirm('Discard unsaved website changes?')
    )
      return;
    if (k !== page) dirty(false);
    change(k);
    menu(false);
    select([]);
    search('');
    filter('');
    choose('');
    window.scrollTo(0, 0);
  }
  function open(kind, item = {}) {
    fail('');
    editor({ kind, item });
  }
  const current = page === 'featured' ? 'projects' : page;
  const all = entries.flatMap(([kind]) =>
    (data[kind] || []).map((item) => ({ ...item, kind })),
  );
  const active = all.filter((i) => i.status !== 'trash');
  const projects = active.filter((i) => i.kind === 'projects');
  const featured = projects.filter(liveFeature);
  const trash = all.filter((i) => i.status === 'trash');
  const rows =
    page === 'featured'
      ? featured
      : page === 'trash'
        ? trash
        : active.filter((i) => i.kind === page);
  const visible = rows.filter(
    (i) =>
      (!status || i.status === status) &&
      (!category || i.category === category) &&
      [titleOf(i), i.category, i.role, i.tags?.join(' ')]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const recent = [...active]
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 5);
  const ready = Object.keys(data).length === entries.length;
  async function run(kind, fn, message) {
    if (busy) return;
    wait(true);
    fail('');
    try {
      await fn();
      editor(null);
      confirm(null);
      select([]);
      notify(message);
      await load(kind);
    } catch (e) {
      fail(e.message);
      confirm(null);
      await load(kind).catch(() => {});
    } finally {
      wait(false);
    }
  }
  function save(payload, restoring) {
    const { kind, item } = edit;
    const id = item._id;
    run(
      kind,
      () =>
        request(
          '/' + kind + (id ? '/' + id : '') + (restoring ? '?restore=1' : ''),
          json(id ? 'PUT' : 'POST', payload),
        ),
      'Changes saved',
    );
  }
  function update(items, patch) {
    const kind = items[0].kind;
    run(
      kind,
      async () => {
        for (const i of items)
          await request('/' + kind + '/' + i._id, json('PUT', patch));
      },
      'Changes saved',
    );
  }
  function move(list, from, to) {
    if (to < 0 || from < 0 || to >= list.length || from === to) return;
    const kind = list[0].kind;
    const ids = list.map(idOf);
    ids.splice(to, 0, ids.splice(from, 1)[0]);
    const subset = new Set(ids);
    let index = 0;
    const order = data[kind].map((i) =>
      subset.has(i._id) ? ids[index++] : i._id,
    );
    run(
      kind,
      () => request('/admin/' + kind + '/order', json('PUT', { ids: order })),
      'Order saved',
    );
  }
  function drag(list, i) {
    return {
      draggable: !busy,
      onDragStart: (e) => e.dataTransfer.setData('text/plain', list[i]._id),
      onDragOver: (e) => e.preventDefault(),
      onDrop: (e) => {
        e.preventDefault();
        move(
          list,
          list.findIndex((r) => r._id === e.dataTransfer.getData('text/plain')),
          i,
        );
      },
    };
  }
  function arrows(list, i) {
    return (
      <>
        <GripVertical />
        <Icon
          icon={ArrowLeft}
          title="Move earlier"
          disabled={busy || !i}
          onClick={() => move(list, i, i - 1)}
        />
        <Icon
          icon={ArrowRight}
          title="Move later"
          disabled={busy || i === list.length - 1}
          onClick={() => move(list, i, i + 1)}
        />
      </>
    );
  }
  function cards(list) {
    return (
      <div className="showcase">
        {list.map((item, i) => (
          <article key={item._id} {...drag(list, i)}>
            <button className="poster" onClick={() => open('projects', item)}>
              <Thumb item={item} kind="projects" />
              <b>{String(i + 1).padStart(2, '0')}</b>
            </button>
            <div className="line">
              <button className="name" onClick={() => open('projects', item)}>
                {titleOf(item)}
              </button>
              {arrows(list, i)}
              <Icon
                icon={Star}
                className="gold"
                title="Unfeature"
                onClick={() => update([item], { featured: false })}
              />
            </div>
          </article>
        ))}
        {!list.length && (
          <button onClick={() => go('projects')}>
            <Plus />
            Feature a published project
          </button>
        )}
      </div>
    );
  }
  const overview = page === 'overview';
  const stats = [
    ['Projects', projects, 'projects', Layers],
    [
      'Published',
      projects.filter((p) => p.status === 'published'),
      'projects',
      Globe,
    ],
    ['Featured', featured, 'featured', Star],
    [
      'Drafts',
      projects.filter((p) => p.status === 'draft'),
      'projects',
      FilePenLine,
    ],
  ];
  const regular = !!types[current] && page !== 'featured';
  const chosen = visible.filter((i) => selected.includes(i._id));
  return (
    <div
      className={
        'workspace' + (compact ? ' compact' : '') + (mobile ? ' mobile' : '')
      }
      aria-busy={busy}
    >
      {mobile && (
        <button
          className="scrim"
          aria-label="Close navigation"
          onClick={() => menu(false)}
        />
      )}
      <aside>
        <Logo />
        {Object.entries(nav).map(([k, v]) => (
          <React.Fragment key={k}>
            {['projects', 'website'].includes(k) && (
              <small>{k === 'projects' ? 'Content' : 'Manage'}</small>
            )}
            <button
              title={v.label}
              className={page === k ? 'active' : ''}
              onClick={() => go(k)}
            >
              <v.icon />
              <span>{v.label}</span>
              {types[k] && <em>{active.filter((i) => i.kind === k).length}</em>}
            </button>
          </React.Fragment>
        ))}
        <div className="profile">
          <div>TV</div>
          <span>
            Thanuka Vishal<small>Administrator</small>
          </span>
          <Icon
            icon={LogOut}
            title="Sign out"
            onClick={() => {
              if (
                !unsaved ||
                window.confirm('Discard unsaved website changes?')
              )
                logout();
            }}
          />
        </div>
      </aside>
      <main>
        <header>
          <Icon
            className="desk"
            icon={ChevronsLeft}
            title="Toggle sidebar"
            onClick={() => collapse(!compact)}
          />
          <Icon
            className="hamb"
            icon={Menu}
            title="Menu"
            onClick={() => menu(true)}
          />
          <small>Workspace　 /</small>
          {nav[page].label}
          <div className="flex-1" />
          <Icon
            icon={light ? Moon : Sun}
            title="Switch theme"
            onClick={toggle}
          />
          <a href="/" target="_blank" rel="noreferrer">
            View site <ArrowUpRight />
          </a>
        </header>
        <section className="page">
          <div className="line heading">
            <div>
              <h1>{overview ? 'Overview' : nav[page].label}</h1>
              <p>
                {overview
                  ? 'Welcome back, Thanuka.'
                  : page === 'website'
                    ? 'Edit content and preview changes before publishing.'
                    : page === 'analytics'
                      ? 'Explore how visitors use your portfolio.'
                      : page === 'featured'
                        ? 'Drag to reorder. The first three projects appear in the hero.'
                        : page === 'trash'
                          ? 'Restore an entry as a private draft.'
                          : page === 'media'
                            ? 'Upload images and reuse them across your portfolio.'
                            : 'Drag items to change their order on the site.'}
              </p>
            </div>
            {(overview || regular) && (
              <button
                className="primary"
                onClick={() => open(overview ? 'projects' : current)}
              >
                <Plus />
                New {overview ? 'project' : types[current].single}
              </button>
            )}
          </div>
          {error && !edit && (
            <p role="alert">
              {error} <button onClick={refresh}>Retry</button>
            </p>
          )}
          {!ready && !error ? (
            <p>Loading content…</p>
          ) : overview ? (
            <>
              <div className="stats">
                {stats.map(([label, items, key, Symbol]) => (
                  <button
                    key={label}
                    onClick={() => {
                      go(key);
                      if (label === 'Published' || label === 'Drafts')
                        filter(label === 'Drafts' ? 'draft' : 'published');
                    }}
                  >
                    <span>
                      <Symbol />
                      {label}
                    </span>
                    <strong>{items.length}</strong>
                    <ArrowUpRight />
                  </button>
                ))}
              </div>
              <div className="line section-title">
                <h2>Homepage reel</h2>
                <button onClick={() => go('featured')}>
                  Manage featured <ArrowRight />
                </button>
              </div>
              {cards(featured.slice(0, 3))}
              <div className="line section-title">
                <h2>Recently updated</h2>
              </div>
              <div className="records">
                {recent.map((item) => (
                  <button
                    className="record"
                    key={item._id}
                    onClick={() => open(item.kind, item)}
                  >
                    <Thumb kind={item.kind} item={item} />
                    <span className="name">
                      {titleOf(item)}
                      <small>{types[item.kind].label}</small>
                    </span>
                    <span className={'badge ' + item.status}>
                      {item.status}
                    </span>
                    <small>
                      {item.updatedAt
                        ? new Date(item.updatedAt).toLocaleDateString()
                        : ''}
                    </small>
                    <Pencil />
                  </button>
                ))}
                {!recent.length && <p>No entries yet.</p>}
              </div>
              <div className="line section-title">
                <h2>Quick actions</h2>
              </div>
              <div className="line bulk">
                {entries.map(([key, spec]) => (
                  <button key={key} onClick={() => open(key)}>
                    <Plus />
                    Add {spec.single}
                  </button>
                ))}
                <button onClick={() => go('media')}>
                  <Photo />
                  Upload images
                </button>
              </div>
            </>
          ) : page === 'website' ? (
            <Settings dirty={dirty} />
          ) : page === 'analytics' ? (
            <Analytics projects={projects} />
          ) : page === 'media' ? (
            <Library />
          ) : page === 'featured' ? (
            <>
              {cards(featured)}
              <div className="line section-title">
                <h2>Other published projects</h2>
              </div>
              <div className="records">
                {projects
                  .filter((i) => i.status === 'published' && !i.featured)
                  .map((item) => (
                    <button
                      className="record"
                      key={item._id}
                      disabled={busy}
                      onClick={() => update([item], { featured: true })}
                    >
                      <Thumb item={item} kind="projects" />
                      <span className="name">{titleOf(item)}</span>
                      <Plus />
                      Feature
                    </button>
                  ))}
                {!projects.some(
                  (i) => i.status === 'published' && !i.featured,
                ) && <p>No other published projects.</p>}
              </div>
            </>
          ) : (
            <>
              <div className="line tvfilters">
                <label>
                  <Search />
                  <input
                    type="search"
                    placeholder={'Search ' + nav[page].label.toLowerCase()}
                    value={query}
                    onChange={(e) => {
                      search(e.target.value);
                      select([]);
                    }}
                  />
                </label>
                {regular && (
                  <select
                    aria-label="Status"
                    value={status}
                    onChange={(e) => {
                      filter(e.target.value);
                      select([]);
                    }}
                  >
                    <option value="">All statuses</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                )}
                {['projects', 'services'].includes(page) && (
                  <select
                    aria-label="Category"
                    value={category}
                    onChange={(e) => {
                      choose(e.target.value);
                      select([]);
                    }}
                  >
                    <option value="">All categories</option>
                    {Array.from(
                      new Set(rows.map((i) => i.category).filter(Boolean)),
                    ).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                )}
                <Icon
                  title="Table view"
                  icon={List}
                  className={!grid ? 'active' : ''}
                  onClick={() => layout(false)}
                />
                <Icon
                  title="Grid view"
                  icon={LayoutGrid}
                  className={grid ? 'active' : ''}
                  onClick={() => layout(true)}
                />
              </div>
              {regular && !!visible.length && (
                <div className="line bulk">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    checked={chosen.length === visible.length}
                    onChange={(e) =>
                      select(e.target.checked ? visible.map(idOf) : [])
                    }
                  />
                  {chosen.length
                    ? chosen.length + ' selected'
                    : visible.length + ' entries'}
                  {!grid && !chosen.length && (
                    <div className="colnames">
                      <span>Status</span>Actions
                    </div>
                  )}
                  {!!chosen.length && (
                    <>
                      <button
                        onClick={() => update(chosen, { status: 'published' })}
                      >
                        <Check />
                        Publish
                      </button>
                      <button
                        onClick={() => update(chosen, { status: 'archived' })}
                      >
                        <Archive />
                        Archive
                      </button>
                      <button onClick={() => confirm(chosen)}>
                        <Trash2 />
                        Trash
                      </button>
                    </>
                  )}
                </div>
              )}
              <div className={grid ? 'tiles' : 'records'}>
                {visible.map((item, i) => {
                  const { kind, _id } = item;
                  return (
                    <article
                      key={_id}
                      className="record"
                      {...(regular ? drag(visible, i) : {})}
                    >
                      {regular && (
                        <input
                          type="checkbox"
                          aria-label={'Select ' + titleOf(item)}
                          checked={selected.includes(_id)}
                          onChange={(e) =>
                            select(
                              e.target.checked
                                ? [...selected, _id]
                                : selected.filter((x) => x !== _id),
                            )
                          }
                        />
                      )}
                      <Thumb kind={kind} item={item} />
                      <button
                        className="name"
                        disabled={!regular}
                        onClick={() => open(kind, item)}
                      >
                        {titleOf(item)}
                        <small>
                          {item.category || item.role || types[kind].label}
                        </small>
                      </button>
                      <span className={'badge ' + item.status}>
                        {item.status}
                      </span>
                      <div className="line actions">
                        {regular ? (
                          <>
                            {arrows(visible, i)}
                            {kind === 'projects' && (
                              <Icon
                                title={item.featured ? 'Unfeature' : 'Feature'}
                                className={item.featured ? 'gold' : ''}
                                icon={Star}
                                onClick={() =>
                                  update([item], { featured: !item.featured })
                                }
                              />
                            )}
                            <Icon
                              icon={Pencil}
                              title="Edit"
                              onClick={() => open(kind, item)}
                            />
                            <Icon
                              icon={Copy}
                              title="Duplicate"
                              onClick={() =>
                                open(kind, {
                                  ...clean(item),
                                  [types[kind].fields[0]]:
                                    titleOf(item) + ' copy',
                                  id: undefined,
                                  status: 'draft',
                                  featured: false,
                                })
                              }
                            />
                            <Icon
                              icon={Trash2}
                              title="Move to trash"
                              onClick={() => confirm([item])}
                            />
                          </>
                        ) : (
                          <button
                            onClick={() => update([item], { status: 'draft' })}
                          >
                            <Undo2 />
                            Restore
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
                {!visible.length && <p>No entries to show.</p>}
              </div>
            </>
          )}
        </section>
      </main>
      {edit && (
        <Editor
          {...edit}
          busy={busy}
          error={error}
          save={save}
          close={() => {
            editor(null);
            fail('');
          }}
        />
      )}
      {remove && (
        <Dialog label="Confirm trash" close={() => confirm(null)}>
          <header>
            Move{' '}
            {remove.length === 1
              ? titleOf(remove[0])
              : remove.length + ' entries'}{' '}
            to trash?
          </header>
          <p>
            These entries will disappear from the public site. You can restore
            them later.
          </p>
          <footer>
            <button onClick={() => confirm(null)}>Cancel</button>
            <button
              className="primary"
              onClick={() => update(remove, { status: 'trash' })}
            >
              Move to trash
            </button>
          </footer>
        </Dialog>
      )}
      {toast && (
        <div role="status">
          <Check />
          {toast}
        </div>
      )}
    </div>
  );
}
