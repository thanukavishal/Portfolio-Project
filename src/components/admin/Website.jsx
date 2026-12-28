import { Library, Dialog } from './Editor';
import React, { useState, useEffect } from 'react';
import { request } from '../../api/portfolioApi';
import { defaults } from '../../website';
import { Preview, History } from './Preview';
import { json } from './content';
const groups = {
  Hero: {
    name: 'Name',
    headline: 'Left headline',
    tagline: 'Right headline',
    availability: 'Availability',
    intro: 'Introduction',
    logo: 'Static logo URL · leave blank for the 3D logo',
    tools: 'Technology names · comma separated',
    speed: '3D rotation speed',
    glow: 'Glow intensity',
  },
  About: {
    expertise: 'What I do',
    about: 'Biography',
    portraitImage: 'Portrait URL',
    location: 'Location',
    university: 'University',
    degree: 'Degree',
    resume: 'Résumé URL',
  },
  Contact: {
    email: 'Email',
    github: 'GitHub URL',
    linkedin: 'LinkedIn URL',
    contact: 'Contact heading',
    closing: 'Closing line',
  },
  Sections: {
    hideTools: 'Technology strip',
    hideReel: 'Homepage reel',
    hideServices: 'Services',
    hideAbout: 'About',
    hideExperience: 'Experience and process',
    hideTestimonials: 'Testimonials',
  },
  SEO: {
    seoTitle: 'Page title',
    description: 'Search description',
    shareImage: 'Social sharing image URL',
    favicon: 'Favicon URL',
  },
  History: {},
};
export default function Settings({ dirty }) {
  const [picker, pick] = useState('');
  const [site, set] = useState(null),
    [tab, open] = useState('Hero'),
    [message, notice] = useState(''),
    [busy, wait] = useState(false);
  useEffect(() => {
    request('/website')
      .then(set)
      .catch((e) => notice(e.message));
  }, []);
  if (!site) return <p>{message || 'Loading website…'}</p>;
  function edit(next) {
    set(next);
    dirty(true);
    notice('Unsaved changes');
  }
  async function publish() {
    wait(true);
    try {
      set(await request('/admin/website', json('PUT', site)));
      dirty(false);
      notice('Website published');
    } catch (e) {
      notice(e.message);
    } finally {
      wait(false);
    }
  }
  const draft = {
    site,
    section: { About: 'about', Hero: 'home', Contact: 'contact' }[tab],
  };
  return (
    <div className="settings">
      <div className="block-card">
        <nav className="line">
          {Object.keys(groups).map((key) => (
            <button
              className={key === tab ? 'active' : ''}
              key={key}
              onClick={() => open(key)}
            >
              {key}
            </button>
          ))}
        </nav>
        <fieldset disabled={busy}>
          {tab === 'History' && (
            <History
              path="website/site"
              restore={(v) => {
                edit(v);
                open('Hero');
              }}
            />
          )}
          {tab === 'SEO' && (
            <p>
              Updated in the browser. Social crawlers that skip JavaScript may
              still use the static page metadata.
            </p>
          )}
          {tab === 'Sections' && (
            <small>Check a section to show it on the website.</small>
          )}
          {Object.entries(groups[tab]).map(([k, label]) => {
            if (tab === 'Sections')
              return (
                <label className="line" key={k}>
                  <input
                    type="checkbox"
                    disabled={k === 'hideTestimonials' && site.hideExperience}
                    checked={
                      !site[k] &&
                      !(k === 'hideTestimonials' && site.hideExperience)
                    }
                    onChange={(e) => edit({ ...site, [k]: !e.target.checked })}
                  />
                  {label}
                </label>
              );
            if (k === 'speed' || k === 'glow')
              return (
                <label key={k}>
                  {label} · {site[k] ?? 1}×
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={site[k] ?? 1}
                    onChange={(e) =>
                      edit({ ...site, [k]: Number(e.target.value) })
                    }
                  />
                </label>
              );
            const Control = [
              'intro',
              'about',
              'expertise',
              'description',
            ].includes(k)
              ? 'textarea'
              : 'input';
            return (
              <div key={k}>
                <label>
                  {label}
                  <Control
                    rows={4}
                    maxLength={2000}
                    value={site[k] ?? defaults[k] ?? ''}
                    placeholder={defaults[k] || 'https://…'}
                    onChange={(e) => edit({ ...site, [k]: e.target.value })}
                  />
                </label>
                {['logo', 'portraitImage', 'shareImage', 'favicon'].includes(
                  k,
                ) && (
                  <button onClick={() => pick(k)}>Choose from library</button>
                )}
              </div>
            );
          })}
        </fieldset>
        <div className="line">
          <small role="alert" style={{ flex: 1, padding: 0, color: 'inherit' }}>
            {message}
          </small>
          <button disabled={busy} className="primary" onClick={publish}>
            Publish website
          </button>
        </div>
      </div>
      <Preview draft={draft} />
      {picker && (
        <Dialog label="Choose image" close={() => pick('')}>
          <header>
            <h2>Choose image</h2>
            <button onClick={() => pick('')}>Close</button>
          </header>
          <div className="editbody">
            <Library
              pick={(url) => {
                edit({ ...site, [picker]: url });
                pick('');
              }}
            />
          </div>
        </Dialog>
      )}
    </div>
  );
}
