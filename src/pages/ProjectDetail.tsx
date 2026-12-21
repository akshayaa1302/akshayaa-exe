import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, LockKeyhole } from 'lucide-react'
import { projects } from '../data/projects'
import { categories, type Project } from '../types/project'
import ProjectCover from '../components/projects/ProjectCover'
import '../styles/projects.css'

type DetailKey = keyof NonNullable<Project['details']>
const sections: { key: DetailKey; title: string; prompt: string }[] = [
  { key: 'problem', title: 'Problem statement', prompt: 'The problem or need this project addressed.' },
  { key: 'solution', title: 'Proposed solution', prompt: 'The approach and intended features.' },
  { key: 'contribution', title: 'My individual contribution', prompt: 'My own responsibilities and work, separated from the team’s.' },
  { key: 'process', title: 'Development process', prompt: 'How the project progressed from planning to implementation.' },
  { key: 'challenges', title: 'Challenges & solutions', prompt: 'The difficulties I encountered and how I addressed them.' },
  { key: 'results', title: 'Results & impact', prompt: 'Verified outcomes, evidence and any supported figures.' },
  { key: 'lessons', title: 'Lessons learnt', prompt: 'What I learned and what I would improve.' },
]

export default function ProjectDetail() {
  const { projectId } = useParams()
  const [params] = useSearchParams()
  const category = categories.find(item => item === params.get('category'))
  const backUrl = category && category !== 'All' ? `/projects?category=${encodeURIComponent(category)}` : '/projects'
  const project = projects.find(item => item.id === projectId)

  if (!project) return (
    <section className="project-archive missing-project">
      <h1>Project not found.</h1>
      <p>This project may have been removed or renamed.</p>
      <Link to={backUrl} className="case-back"><ArrowLeft size={16} aria-hidden="true"/> Back to projects</Link>
    </section>
  )

  const availableSections = sections.filter(section => Boolean(project.details?.[section.key]?.trim()))
  const missingSections = sections.filter(section => !project.details?.[section.key]?.trim())
  // Only proper http(s) links are rendered, and none are supplied for internship projects by default.
  const links = (project.links ?? []).filter(link => /^https?:\/\//i.test(link.url))

  return (
    <article className="project-archive case-study" aria-labelledby="case-title">
      <Link to={backUrl} className="case-back"><ArrowLeft size={17} aria-hidden="true"/> Back to projects</Link>
      <header className="case-hero">
        <div>
          <p className="project-category">{project.category} · {project.status}</p>
          <h1 id="case-title">{project.title}</h1>
          <p className="case-summary">{project.description}</p>
          {project.technologies.length > 0 && (
            <ul className="project-tags" aria-label="Technologies">
              {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
          )}
        </div>
        <ProjectCover project={project}/>
      </header>

      {project.category === 'Internship' && (
        <aside className="case-confidential">
          <LockKeyhole size={19} aria-hidden="true"/>
          <div><strong>Confidentiality</strong><p>Only approved, non-confidential information will be included. No proprietary source code, internal screenshots or customer data are published here.</p></div>
        </aside>
      )}

      <div className="case-body">
        <section className="case-section">
          <h2>Overview</h2>
          <p>{project.details?.overview || project.description}</p>
        </section>
        <section className="case-section">
          <h2>Technologies used</h2>
          {project.technologies.length
            ? <p>{project.technologies.join(' · ')}</p>
            : <p className="case-pending">Technology details to confirm.</p>}
        </section>
        {availableSections.map(section => (
          <section key={section.key} className="case-section">
            <h2>{section.title}</h2>
            <p>{project.details?.[section.key]}</p>
          </section>
        ))}
        {missingSections.length > 0 && (
          <section className="case-section case-wip">
            <h2>Still to document</h2>
            <dl>{missingSections.map(section => <div key={section.key}><dt>{section.title}</dt><dd>{section.prompt}</dd></div>)}</dl>
          </section>
        )}
        <section className="case-section">
          <h2>Project materials</h2>
          {project.screenshots?.length ? (
            <div className="case-screenshots">
              {project.screenshots.map((shot, i) => <figure key={`${shot.src}-${i}`}><img src={shot.src} alt={shot.alt} loading="lazy" decoding="async"/>{shot.caption && <figcaption>{shot.caption}</figcaption>}</figure>)}
            </div>
          ) : <p className="case-pending">Screenshots or supporting materials will be added when available and approved for sharing.</p>}
          {links.length > 0 && (
            <div className="case-links">{links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={16} aria-hidden="true"/></a>)}</div>
          )}
        </section>
      </div>

      <Link to={backUrl} className="case-back case-end"><ArrowLeft size={17} aria-hidden="true"/> Back to projects</Link>
    </article>
  )
}
