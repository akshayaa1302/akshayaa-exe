import { Link } from 'react-router-dom'
import { ArrowUpRight, FileText } from 'lucide-react'
import { professionalExperience, leadershipExperience, otherInvolvement, recognitions } from '../data/experience'
import ExperienceEntry from '../components/experience/ExperienceEntry'
import '../styles/experience.css'

export default function Experience() {
  return (
    <article className="experience-page">
      <header className="experience-intro">
        <div>
          <h1>Learning, leading<br/>and <em>growing.</em></h1>
          <p className="experience-handwritten">the experiences that shape me.</p>
        </div>
        <div className="experience-intro-copy">
          <p>A look at what I have been involved in, both as an Information Technology student and beyond the classroom.</p>
          <Link to="/resume" className="experience-outline-link"><FileText size={16} aria-hidden="true"/> View my résumé</Link>
        </div>
      </header>

      <nav className="experience-jump-links" aria-label="Experience sections">
        <a href="#professional">Professional</a>
        <a href="#leadership">Leadership</a>
        <a href="#involvement">Other involvement</a>
        <a href="#recognition">Recognition</a>
      </nav>

      <section className="experience-section" id="professional" aria-labelledby="professional-title">
        <div className="experience-section-heading">
          <h2 id="professional-title">Professional <em>experience.</em></h2>
          <p>Applying what I learn to real work.</p>
        </div>
        <ul className="experience-timeline">
          {professionalExperience.map(entry => <ExperienceEntry entry={entry} key={entry.id}/>)}
        </ul>
        <p className="experience-discretion">Internship details are kept general until approved for public sharing. Measurable outcomes will be added only when verified.</p>
      </section>

      <section className="experience-section experience-leadership" id="leadership" aria-labelledby="leadership-title">
        <div className="experience-section-heading">
          <h2 id="leadership-title">Leadership <em>& community.</em></h2>
          <p>Growing through the things I do with others.</p>
        </div>
        <ul className="experience-timeline">
          {leadershipExperience.map(entry => <ExperienceEntry entry={entry} key={entry.id}/>)}
        </ul>
        <div className="experience-paper-note">
          <p className="experience-handwritten">There’s a whole other side of my poly journey.</p>
          <Link to="/life" className="experience-text-link">Open my life scrapbook <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>

      <section className="experience-section" id="involvement" aria-labelledby="involvement-title">
        <div className="experience-section-heading">
          <h2 id="involvement-title">Outside <em>the classroom.</em></h2>
        </div>
        <ul className="experience-timeline">
          {otherInvolvement.map(entry => <ExperienceEntry entry={entry} key={entry.id}/>)}
        </ul>
      </section>

      <section className="experience-section recognition-section" id="recognition" aria-labelledby="recognition-title">
        <div className="experience-section-heading">
          <h2 id="recognition-title">Certifications <em>& achievements.</em></h2>
        </div>
        {recognitions.length ? (
          <ul className="recognition-list">
            {recognitions.map(item => (
              <li key={item.id}>
                <h3>{item.title}</h3>
                {(item.issuer || item.date) && <p className="recognition-meta">{[item.issuer, item.date].filter(Boolean).join(' · ')}</p>}
                {item.description && <p>{item.description}</p>}
                {item.url && /^https?:\/\//i.test(item.url) && <a href={item.url} target="_blank" rel="noopener noreferrer" className="experience-text-link">View credential <ArrowUpRight size={15} aria-hidden="true"/></a>}
              </li>
            ))}
          </ul>
        ) : (
          <div className="recognition-empty"><p>Verified certificates and achievements will be added here.</p></div>
        )}
      </section>
      <div className="experience-closing"><Link to="/projects" className="experience-outline-link">Explore my technical projects <ArrowUpRight size={17} aria-hidden="true"/></Link></div>
    </article>
  )
}
