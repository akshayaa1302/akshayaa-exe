import { Link } from 'react-router-dom'
import { Download, Printer, ArrowUpRight } from 'lucide-react'
import { about, skillNotes } from '../data/about'
import { professionalExperience, leadershipExperience, otherInvolvement, recognitions } from '../data/experience'
import { projects } from '../data/projects'
import { contact, publicEmail, publicProfileUrl } from '../data/contact'
import type { ExperienceEntry } from '../types/experience'
import '../styles/profile-pages.css'

function ResumeEntry({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="resume-entry">
      <div className="resume-entry-title">
        <h3>{entry.organisation}</h3>
        {entry.period && <span>{entry.period}</span>}
      </div>
      <p className="resume-role">{entry.roles.join(' · ')}</p>
      <p>{entry.summary}</p>
      {!!entry.contributions?.length && <ul>{entry.contributions.map(text => <li key={text}>{text}</li>)}</ul>}
      {!!entry.outcomes?.length && <ul>{entry.outcomes.map(text => <li key={text}>{text}</li>)}</ul>}
    </div>
  )
}

export default function Resume() {
  const email = publicEmail(contact.email)
  const linkedin = publicProfileUrl(contact.linkedin, 'linkedin.com')
  const github = publicProfileUrl(contact.github, 'github.com')
  const highlights = ['daily-report-generator','monthly-report-generator','userlist-automation','akshayaa-exe'].flatMap(id => {
    const project = projects.find(item => item.id === id)
    return project ? [project] : []
  })
  return (
    <article className="profile-page resume-page">
      <header className="profile-editorial-header resume-print-hide">
        <div><h1>My <em>résumé.</em></h1><p className="profile-script">my journey, at a glance.</p></div>
        <div className="resume-actions">
          {about.resumeFile && <a className="profile-button primary" href={about.resumeFile} download><Download size={16} aria-hidden="true"/> Download résumé PDF</a>}
          <button type="button" className="profile-button" onClick={() => window.print()}><Printer size={16} aria-hidden="true"/> Print / save as PDF</button>
          {!about.resumeFile && <p className="resume-download-note">A dedicated résumé PDF will appear once it is added.</p>}
        </div>
      </header>
      <div className="resume-paper">
        <header className="resume-paper-heading">
          <h2>{about.name}</h2>
          <p>{about.education.course} · {about.education.school}</p>
          {(email || linkedin || github) && <div className="resume-contact-links">
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            {github && <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          </div>}
        </header>
        <section className="resume-section"><h2>Profile</h2><p>{about.intro[0]}</p></section>
        <section className="resume-section"><h2>Education</h2><h3>{about.education.school}</h3><p>{about.education.course} — {about.education.status}</p></section>
        <section className="resume-section"><h2>Professional experience</h2>{professionalExperience.map(entry => <ResumeEntry entry={entry} key={entry.id}/>)}</section>
        <section className="resume-section">
          <h2>Selected projects</h2>
          {highlights.map(project => <div className="resume-project" key={project.id}><h3>{project.title}</h3><p>{project.description}</p></div>)}
        </section>
        <section className="resume-section"><h2>Leadership & involvement</h2>{[...leadershipExperience,...otherInvolvement].map(entry => <ResumeEntry key={entry.id} entry={entry}/>)}</section>
        <section className="resume-section"><h2>Technical skills & learning</h2><dl className="resume-skills">{skillNotes.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.text}</dd></div>)}</dl></section>
        {recognitions.length > 0 && <section className="resume-section"><h2>Certifications & achievements</h2>{recognitions.map(item => <div className="resume-project" key={item.id}><h3>{item.title}</h3><p>{[item.issuer,item.date].filter(Boolean).join(' · ')}</p>{item.description && <p>{item.description}</p>}</div>)}</section>}
      </div>
      <div className="resume-print-hide resume-end"><Link to="/experience" className="profile-button">More about my experience <ArrowUpRight size={16} aria-hidden="true"/></Link><Link to="/contact" className="profile-button">Get in touch <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    </article>
  )
}
