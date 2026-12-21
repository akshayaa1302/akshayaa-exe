import { FileText, Workflow, Gamepad2, Monitor, ShoppingCart, Heart, BookOpen, Shield, Presentation, FolderOpen } from 'lucide-react'
import type { Project, ProjectKind } from '../../types/project'

const icons: Record<ProjectKind, typeof FileText> = {
  report: FileText,
  automation: Workflow,
  game: Gamepad2,
  web: Monitor,
  cart: ShoppingCart,
  care: Heart,
  library: BookOpen,
  security: Shield,
  design: Presentation,
  portfolio: FolderOpen,
}

export default function ProjectCover({ project }: { project: Project }) {
  const Icon = icons[project.kind]
  return (
    <div className={`project-cover theme-${project.category.toLowerCase()}`}>
      {project.thumbnail ? (
        <img src={project.thumbnail.src} alt={project.thumbnail.alt} loading="lazy" decoding="async"/>
      ) : (
        <div className="archive-art">
          <div className="archive-paper" aria-hidden="true"/>
          <div className="archive-tape" aria-hidden="true"/>
          <div className="archive-symbol" aria-hidden="true"><Icon size={48} strokeWidth={1.1}/></div>
          <span className="archive-caption">Project cover · image to add</span>
        </div>
      )}
    </div>
  )
}
