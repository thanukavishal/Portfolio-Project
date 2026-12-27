import React, { useRef } from 'react';
import { ArrowRight, ArrowUp, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { resume } from './Navbar';

export default function Footer() {
  const contact = useRef(null);
  const email = 'mailto:' + personalInfo.email;
  function compose(e) {
    e.preventDefault();
    const {name, reply, topic, message} = Object.fromEntries(new FormData(e.currentTarget));
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + reply);
    location.href = email + '?subject=' + encodeURIComponent(topic) + '&body=' + body;
  }
  return (
    <footer id="contact">
      <div className="invitation">
        <h2>Have a project in mind?<br/>Let’s build it together.</h2>
        <button className="round solid" onClick={()=>contact.current.showModal()}>Let’s talk <ArrowRight /></button>
      </div>
      <dialog className="sheet" data-lenis-prevent ref={contact} aria-label="Contact Thanuka">
        <button className="dismiss" aria-label="Close" onClick={()=>contact.current.close()}><X/></button>
        <form onSubmit={compose}>
          <h2>Let’s talk</h2>
          <input name="name" required aria-label="Name" placeholder="Your name"/>
          <input name="reply" type="email" required aria-label="Email" placeholder="Your email"/>
          <input name="topic" required aria-label="Subject" placeholder="Subject"/>
          <textarea name="message" required aria-label="Message" placeholder="Tell me about your idea" rows="4"/>
          <button className="round solid">Open email app <ArrowRight /></button>
          <a href={email}>{personalInfo.email}</a>
        </form>
      </dialog>
      <div className="bottom">
        <div><small>Get in touch</small><a href={email}>{personalInfo.email}</a></div>
        <div><small>Explore</small><a href="#expertise">Expertise</a><a href="#projects">Work</a><a href="#about">About</a><a href={resume}>Résumé</a></div>
        <div><small>Elsewhere</small><a href={personalInfo.github}>GitHub ↗</a><a href={personalInfo.linkedin}>LinkedIn ↗</a></div>
        <a href={location.hash === '#archive' ? '#archive' : '#home'}>Back to top <ArrowUp size={18}/></a>
        <small>© {new Date().getFullYear()} {personalInfo.name}</small>
      </div>
      <div className="signature" aria-hidden="true">THANUKA VISHAL</div>
    </footer>
  );
}
