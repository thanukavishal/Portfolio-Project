import { createContext, useContext, useEffect, useState } from 'react';
import { personalInfo } from './data/portfolioData';
import { API_BASE, request } from './api/portfolioApi';

export const defaults = {
  name: personalInfo.name,
  headline: 'Full-stack developer',
  tagline: '& interface designer',
  availability: 'Available for internships',
  intro:
    'I’m Thanuka Vishal, a Computer Science undergraduate at the University of Peradeniya in Sri Lanka.',
  expertise:
    'I design interfaces and build the software behind them, from full-stack web apps to tools that use computer vision.',
  location: personalInfo.location,
  university: personalInfo.university,
  degree: personalInfo.degree,
  about:
    'I’m studying Computer Science at the University of Peradeniya. I’m especially interested in how AI tools fit into everyday work, and how design can make them easier to use.',
  resume: '/assets/Thanuka_Vishal_CV.pdf',
  email: personalInfo.email,
  github: personalInfo.github,
  linkedin: personalInfo.linkedin,
  contact: 'Have a project in mind?',
  closing: 'Let’s build it together.',
  tools: 'React, Node.js, Figma, Python, MongoDB, OpenCV, Git, Tailwind CSS',
  favicon: '/assets/Thanuka_Vishal_logo.png',
  seoTitle:
    'Thanuka Vishal — Computer Science Undergraduate & Full-Stack Developer',
  description: document.querySelector('meta[name="description"]').content,
};
export const Website = createContext(defaults);
export const useWebsite = () => useContext(Website);
export const preview =
  window.parent !== window &&
  new URLSearchParams(location.search).has('studio');
export function resolve(settings) {
  const site = {
    ...defaults,
    ...Object.fromEntries(
      Object.entries(settings).filter(([, value]) => value !== ''),
    ),
  };
  for (const key of [
    'github',
    'linkedin',
    'resume',
    'portraitImage',
    'logo',
    'shareImage',
    'favicon',
  ]) {
    if (!site[key]) continue;
    try {
      const url = new URL(site[key], location.origin);
      if (!['https:', 'http:'].includes(url.protocol)) throw Error();
    } catch {
      site[key] = defaults[key];
    }
  }
  site.portraitImage ||= personalInfo.portraitImage;
  return site;
}

export function track(event, project) {
  if (preview || navigator.doNotTrack === '1' || navigator.globalPrivacyControl)
    return;
  const device = window.innerWidth < 800 ? 'mobile' : 'desktop';
  const host = document.referrer ? new URL(document.referrer).hostname : '';
  const source =
    !host || host === location.hostname
      ? 'direct'
      : /(google|bing|duckduckgo|yahoo)\./.test(host)
        ? 'search'
        : /(linkedin|facebook|instagram|twitter|reddit|x)\.com$/.test(host)
          ? 'social'
          : 'other';
  fetch(API_BASE + '/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, device, source, project }),
    keepalive: true,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  }).catch(() => {});
}
export function usePublicSite(archive) {
  const [settings, set] = useState({});
  const [draft, show] = useState({});
  useEffect(() => {
    request('/website')
      .then(set)
      .catch(() => {});
    if (!preview) return;
    function receive(e) {
      if (e.origin === location.origin && e.source === parent && e.data?.studio)
        show(e.data.studio);
    }
    window.addEventListener('message', receive);
    parent.postMessage('studio-ready', location.origin);
    return () => window.removeEventListener('message', receive);
  }, []);
  const site = resolve(draft.site || settings);
  useEffect(() => {
    document.title = site.seoTitle;
    document.querySelector('link[rel=icon]').href = site.favicon;
    document.querySelector('meta[name=description]').content = site.description;
    for (const [key, value] of Object.entries({
      title: site.seoTitle,
      description: site.description,
      image: site.shareImage,
    })) {
      if (!value) {
        document.querySelector('meta[property="og:' + key + '"]')?.remove();
        continue;
      }
      let tag = document.querySelector('meta[property="og:' + key + '"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', 'og:' + key);
        document.head.append(tag);
      }
      tag.content =
        key === 'image' ? new URL(value, location.href).href : value;
    }
  }, [site.seoTitle, site.description, site.favicon, site.shareImage]);
  useEffect(() => {
    const timer = setTimeout(() => track(archive ? 'archive' : 'view'), 120);
    return () => clearTimeout(timer);
  }, [archive]);
  return { site, draft };
}
