export interface ExperienceEntry {
  id: string
  organisation: string
  roles: string[]
  period?: string
  summary: string
  contributions?: string[]
  outcomes?: string[]
  projectIds?: string[]
}

export interface RecognitionEntry {
  id: string
  title: string
  issuer?: string
  date?: string
  description?: string
  url?: string
}
