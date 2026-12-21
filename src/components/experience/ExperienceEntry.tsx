import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import type { ExperienceEntry as Entry } from '../../types/experience'

export default function ExperienceEntry({ entry }: { entry: Entry }) {
  const linkedProjects = (entry.projectIds ?? []).flatMap(id => {
    const project = projects.find(item => item.id === id)
    return project ? [project] : []
  })

  return (
    <li className="experience-entry">
      <div className="experience-entry-meta">
        <span className="experience-date">{entry.period || 'Dates to add'}</span>
        <h3>{entry.organisation}</h3>
        <ul className="experience-roles" aria-label="Roles">
          {entry.roles.map(role => <li key={role}>{role}</li>)}
        </ul>
      </div>
      <div className="experience-entry-story">
        <p>{entry.summary}</p>
        {entry.contributions?.length ? (
          <div className="experience-contributions">
            <h4>Responsibilities & contributions</h4>
            <ul>{entry.contributions.map(text => <li key={text}>{text}</li>)}</ul>
          </div>
        ) : null}
        {entry.outcomes?.length ? (
          <div className="experience-contributions">
            <h4>Verified outcomes</h4>
            <ul>{entry.outcomes.map(text => <li key={text}>{text}</li>)}</ul>
          </div>
        ) : null}
        {linkedProjects.length > 0 && (
          <div className="experience-projects">
            <h4>Related projects</h4>
            {linkedProjects.map(project => <Link key={project.id} to={`/projects/${project.id}?category=Internship`}>
              {project.title}<ArrowUpRight size={16} aria-hidden="true"/>
            </Link>)}
          </div>
        )}
      </div>
    </li>
  )
}
