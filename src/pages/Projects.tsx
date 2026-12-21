import { useSearchParams } from 'react-router-dom'
import ProjectCard from '../components/projects/ProjectCard'
import { projects } from '../data/projects'
import { categories, type ProjectFilter } from '../types/project'
import '../styles/projects.css'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const query = params.get('category')
  const filter: ProjectFilter = categories.find(category => category === query) ?? 'All'
  const visibleProjects = projects.filter(project => filter === 'All' || project.category === filter)

  function selectCategory(category: ProjectFilter) {
    const next = new URLSearchParams(params)
    if (category === 'All') next.delete('category')
    else next.set('category', category)
    setParams(next, { replace: true })
  }

  return (
    <section className="project-archive" aria-labelledby="projects-title">
      <header className="project-intro">
        <div>
          <h1 id="projects-title">Things I’ve <em>built.</em></h1>
          <p className="project-script">an archive of projects & little experiments.</p>
        </div>
        <p className="project-intro-description">
          A collection of academic, internship, hackathon and personal projects.
          I’m still recovering some of my earlier work and preparing the case studies.
        </p>
      </header>

      <div className="project-filter-bar">
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {categories.map(category => (
            <button key={category} type="button" aria-pressed={filter === category}
              className={filter === category ? 'selected' : ''} onClick={() => selectCategory(category)}>
              {category}
            </button>
          ))}
        </div>
        <p className="project-count" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
      </div>

      {visibleProjects.length ? (
        <div className="project-grid">
          {visibleProjects.map(project => <ProjectCard key={project.id} project={project} filter={filter}/>)}
        </div>
      ) : (
        <div className="empty-projects"><p>No projects in this category yet.</p><button type="button" onClick={() => selectCategory('All')}>View all projects</button></div>
      )}
    </section>
  )
}
