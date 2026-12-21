export const categories = ['All', 'Internship', 'Academic', 'Hackathons', 'Personal'] as const
export type ProjectFilter = typeof categories[number]
export type ProjectCategory = Exclude<ProjectFilter, 'All'>
export type ProjectStatus = 'Materials to recover' | 'Public details pending' | 'In development'
export type ProjectKind = 'report' | 'automation' | 'game' | 'web' | 'cart' | 'care' | 'library' | 'security' | 'design' | 'portfolio'

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
}

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  status: ProjectStatus
  kind: ProjectKind
  description: string
  technologies: string[]
  thumbnail?: ProjectImage
  screenshots?: ProjectImage[]
  links?: { label: string; url: string }[]
  details?: {
    overview?: string
    problem?: string
    solution?: string
    contribution?: string
    process?: string
    challenges?: string
    results?: string
    lessons?: string
  }
}
