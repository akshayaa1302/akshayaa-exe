import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, BookOpen, FileText } from 'lucide-react'
import { about, journey, lifeNotes, skillNotes } from '../data/about'
import ScrapPhoto from '../components/about/ScrapPhoto'
import PaperBotanical from '../components/about/PaperBotanical'
import '../styles/about.css'

export default function About() {
  return (
    <article className="about-editorial">
      <section className="about-opening" aria-labelledby="about-title">
        <div className="about-headline">
          <p className="about-kicker">A little about me</p>
          <h1 id="about-title">Somewhere between <em>code</em> and <em>creativity.</em></h1>
          <div className="about-collage">
            <span className="collage-sun" aria-hidden="true"/>
            <span className="collage-paper" aria-hidden="true"/>
            <span className="collage-grid" aria-hidden="true"/>
            <PaperBotanical/>
            <div className="collage-note">a little bit<br/>of everything.</div>
          </div>
        </div>
        <div className="about-intro">
          <ScrapPhoto photo={about.portrait} className="about-portrait"/>
          <h2>Hi, I’m {about.name}.</h2>
          {about.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <dl className="education-lines">
            <div><dt>Education</dt><dd>{about.education.school}</dd></div>
            <div><dt>Course</dt><dd>{about.education.course}</dd></div>
            <div><dt>Currently</dt><dd>{about.education.status}</dd></div>
          </dl>
          <div className="about-actions">
            <Link to="/resume"><FileText size={16} aria-hidden="true"/> View résumé</Link>
            {about.resumeFile && <a href={about.resumeFile} download>Download PDF <ArrowDown size={15} aria-hidden="true"/></a>}
          </div>
        </div>
      </section>

      <div className="about-section-lead">
        <div>
          <p className="about-handwritten">turn the page...</p>
          <h2 id="journey-title">Three years, <em>many little stories.</em></h2>
        </div>
        <p>A scrapbook of my time at Singapore Polytechnic.</p>
      </div>
      <section className="notebook" aria-labelledby="journey-title">
        <div className="notebook-page notebook-left">
          <span className="notebook-page-label">My poly journal</span>
          <div className="notebook-entry first-entry">
            <ScrapPhoto photo={journey[0].photo} className="tilt-left"/>
            <div className="entry-copy">
              <span className="paper-highlight">{journey[0].year}</span>
              <h3>{journey[0].title}</h3>
              <p>{journey[0].text}</p>
            </div>
          </div>
          <div className="notebook-entry second-entry">
            <div className="entry-copy">
              <span className="paper-highlight rose-highlight">{journey[1].year}</span>
              <h3>{journey[1].title}</h3>
              <p>{journey[1].text}</p>
            </div>
            <ScrapPhoto photo={journey[1].photo} className="tilt-right"/>
          </div>
          <p className="notebook-margin-note">the little things matter, too.</p>
        </div>
        <div className="notebook-page notebook-right">
          <div className="notebook-final-year">
            <ScrapPhoto photo={journey[2].photo} className="tilt-right"/>
            <div className="entry-copy">
              <span className="paper-highlight lilac-highlight">{journey[2].year}</span>
              <h3>{journey[2].title}</h3>
              <p>{journey[2].text}</p>
            </div>
          </div>
          <div className="notebook-pocket">
            <PaperBotanical/>
            <p className="about-handwritten">More memories to stick here...</p>
            <Link to="/life" className="about-text-link">Open my life scrapbook <ArrowUpRight size={15} aria-hidden="true"/></Link>
          </div>
        </div>
      </section>

      <section className="about-life" aria-labelledby="beyond-title">
        <div className="about-life-heading">
          <h2 id="beyond-title">Beyond <em>the screen.</em></h2>
          <p>Not every part of my story happens in front of a computer.</p>
        </div>
        <div className="life-collage">
          {lifeNotes.map((item, i) => (
            <div className={`life-cutout life-cutout-${i + 1}`} key={item.title}>
              <ScrapPhoto photo={item.photo} className={i === 1 ? 'tilt-right' : 'tilt-left'}/>
              <div className="life-copy">
                <h3>{item.title}</h3>
                <p className="life-role">{item.role}</p>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <Link to="/experience" className="about-text-link">More about my leadership & experience <ArrowUpRight size={16} aria-hidden="true"/></Link>
      </section>

      <section className="about-learning" aria-labelledby="learning-title">
        <div className="learning-heading">
          <p className="about-handwritten">notes to my future self</p>
          <h2 id="learning-title">Always <em>learning.</em></h2>
          <p>A few things I’m exploring, building with and getting better at.</p>
        </div>
        <dl className="skills-list">
          {skillNotes.map(skill => <div key={skill.title}><dt>{skill.title}</dt><dd>{skill.text}</dd></div>)}
        </dl>
        <Link to="/projects" className="about-text-link">See what I’ve been building <ArrowUpRight size={15} aria-hidden="true"/></Link>
      </section>

      <section className="about-next" aria-labelledby="next-title">
        <div className="next-paper">
          <BookOpen size={28} strokeWidth={1} aria-hidden="true"/>
          <h2 id="next-title">To be <em>continued.</em></h2>
          <p>{about.aspiration}</p>
          <p className="about-handwritten">with curiosity, Akshayaa ♡</p>
          <Link to="/contact" className="about-text-link">Say hello <ArrowUpRight size={15} aria-hidden="true"/></Link>
        </div>
        <PaperBotanical/>
      </section>
    </article>
  )
}
