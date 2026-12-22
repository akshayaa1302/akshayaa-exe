import { Link } from 'react-router-dom'
import { ArrowUpRight, Code2, Database, Palette, BookOpen } from 'lucide-react'
import { skillNotes } from '../data/about'
import { projects } from '../data/projects'
import '../styles/profile-pages.css'

const skillIcons = [Code2, Database, Palette, BookOpen]
const relatedIds = [
  ['akshayaa-exe', 'bed-gaming-website'],
  ['java-library-management', 'daily-report-generator', 'monthly-report-generator'],
  ['dda-ideathon', 'humanity-hackathon'],
  ['akshayaa-exe'],
]

export default function Skills() {
  return (
    <article className="profile-page skills-page">
      <header className="profile-editorial-header">
        <div>
          <h1>A growing <em>toolbox.</em></h1>
          <p className="profile-script">always a work in progress.</p>
        </div>
        <p>Tools and technologies I have explored or am currently learning through coursework, internship and independent development.</p>
      </header>
      <div className="skill-sheets">
        {skillNotes.map((group, index) => {
          const Icon = skillIcons[index % skillIcons.length]
          const linked = (relatedIds[index] ?? []).flatMap(id => {
            const project = projects.find(item => item.id === id)
            return project ? [project] : []
          })
          return (
            <section className={`skill-sheet skill-sheet-${index % 4}`} key={group.title}>
              <Icon size={29} strokeWidth={1.25} aria-hidden="true"/>
              <h2>{group.title}</h2>
              <p>{group.text}</p>
              {linked.length > 0 && (
                <div className="skill-project-links">
                  <h3>Related projects</h3>
                  {linked.map(project => <Link key={project.id} to={`/projects/${project.id}`}>{project.title}<ArrowUpRight size={15} aria-hidden="true"/></Link>)}
                </div>
              )}
            </section>
          )
        })}
      </div>
      <Link to="/projects" className="profile-button">Explore the project archive <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </article>
  )
}
