import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, Plus, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Cover } from './Projects';

export const resume = '/assets/Thanuka_Vishal_CV.pdf';

export default function Navbar({ projects, services, onOpen }) {
  const [menu, setMenu] = useState('');
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', y => {
    setScrolled(y > 40);
    if (Math.abs(y - scrollY.getPrevious()) > 1 || y < 100) {
      setHidden(y > 100 && y > scrollY.getPrevious());
    }
  });
  const close = () => setMenu('');
  useEffect(() => {
    const escape = e => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  const panels = {
    Expertise: services.map(s => [s.title, '#expertise']),
    Work: [['Selected work','#projects'], ...projects.slice(0,4).map(p => [p.title, p])],
    About: [['About me','#about'],['Experience & education','#experience'],['How I work','#process']],
  };
  const mobile = menu === 'Menu';
  const links = mobile ? [['Expertise','#expertise'],['Work','#projects'],['All projects','#archive'],['About','#about'],['Résumé', resume],['Contact','#contact']] : panels[menu];
  const preview = menu === 'Work' && projects[0];

  return (
    <>
      {menu && <div className="nav-shade" onClick={close} />}
      <header className={'mast' + (menu ? ' expanded' : '') + (scrolled ? ' dark' : '') + (hidden && !menu ? ' away' : '')}
        onMouseLeave={close} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
        <div className="nav-bar">
          <a href="#home" className="wordmark" onClick={close} onMouseEnter={close}>THANUKA VISHAL</a>
          <nav>
            {Object.keys(panels).map(label => (
              <button key={label} aria-expanded={menu === label}
                onMouseEnter={() => setMenu(label)} onClick={() => setMenu(label)}>
                {label} <Plus size={14} />
              </button>
            ))}
            <a href={resume} target="_blank" rel="noreferrer" onMouseEnter={close}>Résumé <ArrowUpRight size={14} /></a>
            <a href="#contact" onMouseEnter={close} onClick={close}>Contact</a>
          </nav>
          <a className="round solid" href="#contact" onMouseEnter={close} onClick={close}>Let’s talk <ArrowRight /></a>
          <button className="mobile-toggle" aria-expanded={mobile} aria-label="Menu" onClick={() => setMenu(mobile ? '' : 'Menu')}>
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
        {menu && <motion.div className="nav-panel" data-lenis-prevent key={menu} initial={{opacity:0,y:-9}} animate={{opacity:1,y:0}}>
          <small>{menu}</small>
          <div className="nav-links" onClick={close}>
            {links.map(([name, target],i) => typeof target === 'string'
              ? <a key={i} href={target}>{name}</a>
              : <button key={target._id} onClick={() => onOpen(target)}>{name}</button>)}
            {menu === 'Work' && <a href="#archive">All projects ↗</a>}
            {menu === 'Expertise' && <a href="#expertise">What I do ↗</a>}
          </div>
          {preview && <button className="menu-art" onClick={() => {close();onOpen(preview);}}>
            <Cover project={preview} /><span>{preview.title} ↗</span>
          </button>}
          {!mobile && !preview && <a className="menu-prompt" onClick={close} href="#contact">Have a project in mind? <br />Let’s talk ↗</a>}
        </motion.div>}
      </header>
    </>
  );
}
