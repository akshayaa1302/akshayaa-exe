import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project, ProjectFilter } from '../../types/project'
import ProjectCover from './ProjectCover'

export default function ProjectCard({ project, filter }: { project: Project; filter: ProjectFilter }) {
  const query = filter === 'All' ? '' : `?category=${encodeURIComponent(filter)}`
  return (
    <article className="project-card">
      <Link className="project-card-link" to={`/projects/${project.id}${query}`}>
        <ProjectCover project={project}/>
        <div className="project-card-content">
          <div className="project-category">{project.category}</div>
          <div className="project-card-title">
            <h2>{project.title}</h2>
            <ArrowUpRight size={19} aria-hidden="true"/>
          </div>
          <p className="project-description">{project.description}</p>
          {project.technologies.length > 0 && (
            <ul className="project-tags" aria-label="Technologies">
              {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
          )}
          <p className="project-status">{project.status}</p>
        </div>
      </Link>
    </article>
  )
}
