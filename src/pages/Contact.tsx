import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, Code2, BriefcaseBusiness, Heart } from 'lucide-react'
import { contact, publicEmail, publicProfileUrl } from '../data/contact'
import { about } from '../data/about'
import '../styles/profile-pages.css'

export default function Contact() {
  const email = publicEmail(contact.email)
  const linkedin = publicProfileUrl(contact.linkedin, 'linkedin.com')
  const github = publicProfileUrl(contact.github, 'github.com')
  return (
    <article className="profile-page contact-page" aria-labelledby="contact-title">
      <header className="profile-editorial-header">
        <div><h1 id="contact-title">A little <em>hello.</em></h1><p className="profile-script">a postcard from my little world.</p></div>
        <p>I'd love to connect about technology, learning, creative projects or new opportunities.</p>
      </header>
      <div className="contact-postcard">
        <div className="contact-letter">
          <p className="contact-greeting">Dear visitor,</p>
          <p>Thank you for taking a little time to explore my digital scrapbook. I hope it gave you a glimpse of the person behind the projects.</p>
          <p className="contact-signoff">With love & curiosity,<br/>{about.name} â™¡</p>
          <Link to="/about" className="contact-text-link">A little more about me <ArrowUpRight size={15} aria-hidden="true"/></Link>
        </div>
        <div className="contact-address">
          <div className="contact-stamp" aria-hidden="true"><Heart size={30} strokeWidth={1}/></div>
          <h2>Let's connect</h2>
          <div className="contact-method">
            <Mail size={22} strokeWidth={1.5} aria-hidden="true"/>
            <div><strong>Email</strong>{email ? <a href={`mailto:${email}?subject=${encodeURIComponent('Hello Akshayaa!')}`}>{email}</a> : <span>To be added</span>}</div>
          </div>
          <div className="contact-method">
            <BriefcaseBusiness size={21} strokeWidth={1.5} aria-hidden="true"/>
            <div><strong>LinkedIn</strong>{linkedin ? <a href={linkedin} target="_blank" rel="noopener noreferrer">Visit my LinkedIn <ArrowUpRight size={14}/></a> : <span>To be added</span>}</div>
          </div>
          <div className="contact-method">
            <Code2 size={21} strokeWidth={1.5} aria-hidden="true"/>
            <div><strong>GitHub</strong>{github ? <a href={github} target="_blank" rel="noopener noreferrer">Explore my GitHub <ArrowUpRight size={14}/></a> : <span>To be added</span>}</div>
          </div>
        </div>
      </div>
      <Link to="/" className="profile-button contact-back">Return to Desktop <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </article>
  )
}

