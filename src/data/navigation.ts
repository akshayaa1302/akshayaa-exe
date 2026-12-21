import {
  UserRound, FolderOpen, BriefcaseBusiness, Camera,
  Code2, FileText, Mail,
} from 'lucide-react'

// One shared source for the page navigation and future desktop shortcuts.
export const navigation = [
  { label: 'About Me', path: '/about', icon: UserRound, description: 'The person behind the screen.' },
  { label: 'My Projects', path: '/projects', icon: FolderOpen, description: 'Things I have built and explored.' },
  { label: 'Experience', path: '/experience', icon: BriefcaseBusiness, description: 'My professional and leadership journey.' },
  { label: 'My Life', path: '/life', icon: Camera, description: 'A scrapbook of little moments.' },
  { label: 'Skills', path: '/skills', icon: Code2, description: 'My ever-growing technical toolbox.' },
  { label: 'Résumé', path: '/resume', icon: FileText, description: 'My experience at a glance.' },
  { label: 'Contact', path: '/contact', icon: Mail, description: 'Let us get in touch.' },
]
