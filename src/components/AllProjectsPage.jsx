import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Cover, Status } from './Projects';

export default function AllProjectsPage({data, status, retry, onOpen}) {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('');
  const filters = [...new Set(data.map(item => item.category).filter(Boolean))];
  const matches = data.filter(p => (!category || p.category === category) &&
    [p.title,p.subtitle,p.description,...(p.tags || [])].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <main className="archive" id="archive">
      <a className="inline-flex gap-3" href="#projects"><ArrowLeft /> Selected work</a>
      <h1>All projects<sup>{data.length}</sup></h1>
      <Status status={status} retry={retry}>
        <div className="filters">
          <input type="search" placeholder="Search projects" aria-label="Search projects" value={query} onChange={e=>setQuery(e.target.value)} />
          <select value={category} aria-label="Category" onChange={e=>setCategory(e.target.value)}>
            <option value="">All categories</option>
            {filters.map(name=><option key={name}>{name}</option>)}
          </select>
        </div>
        {!matches.length && <p>{data.length ? 'No matching projects.' : 'No published projects yet.'}</p>}
        <div className="archive-grid">
          {matches.map(item=><button key={item._id} onClick={()=>onOpen(item)}>
            <div><Cover project={item} /></div>
            <h2>{item.title} <ArrowUpRight /></h2><small>{item.category}</small>
          </button>)}
        </div>
      </Status>
    </main>
  );
}
