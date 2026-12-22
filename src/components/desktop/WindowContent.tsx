import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import PixelIcon from './PixelIcon'
import { navigation } from '../../data/navigation'
import { about } from '../../data/about'
import type { WindowId } from '../../types/desktop'

export const shortcuts = [
  ...navigation.map(item => ({ ...item, id: item.path.slice(1) as WindowId })),
  { id: 'notes' as const, label: 'Sticky Notes', path: '', description: 'Little reminders to keep close.' },
]

export const desktopExtras = [
  { id: 'music' as const, label: 'Music Player' },
  { id: 'wallpaper' as const, label: 'Wallpaper' },
]

export function windowTitle(id: WindowId) {
  if (id === 'welcome') return 'welcome.exe'
  return [...shortcuts, ...desktopExtras].find(item => item.id === id)?.label ?? id
}

const previews: Partial<Record<WindowId, string>> = {
  about: 'Get to know me beyond the screen — my poly journey, interests and aspirations.',
  projects: 'Explore my academic, internship, hackathon and personal projects as I put my collection together.',
  experience: 'My journey through internship, DanceSport leadership and school involvement.',
  life: 'A little digital scrapbook of performances, friends and school memories.',
  skills: 'A growing collection of tools, technologies and skills I am learning.',
  resume: 'A concise overview of my education, experience and leadership. View my résumé and print or save a PDF.',
  contact: 'Find my professional links and contact details once they have been added.',
}

export function WelcomeContent() {
  return (
    <div className="welcome-content">
      <div className="welcome-art">
        <div className="portrait-placeholder" aria-label={about.portrait.src ? undefined : "Portrait placeholder"}>
          {about.portrait.src ? <img src={about.portrait.src} alt={about.portrait.alt} className="w-full h-full object-cover"/> : <svg viewBox="0 0 64 76" aria-hidden="true" shapeRendering="crispEdges">
            <path d="M0 0H64V76H0Z" fill="#D7DBC7"/>
            <path d="M8 62H56V76H8Z" fill="#A5B39A"/>
            <path d="M23 20H41V24H46V49H18V24H23Z" fill="#8B9685"/>
            <path d="M25 25H39V43H25Z" fill="#F2EEE3"/>
            <path d="M16 53H48V69H16Z" fill="#8B9685"/>
            <path d="M3 11H8V16H3ZM56 20H61V25H56ZM48 5H51V8H48Z" fill="#F2EEE3"/>
          </svg>}
        </div>
        <span>{about.portrait.src ? about.portrait.caption : "my portrait goes here ♡"}</span>
      </div>
      <div className="welcome-copy">
        <p className="desktop-eyebrow">Hello, world! ✳</p>
        <h1>Hi, I’m {about.name}.</h1>
        <p className="welcome-handwriting">A little bit of code, a little bit of life.</p>
        <p>I'm a final-year Diploma in Information Technology student at Singapore Polytechnic. Here’s a little collection of what I build, what I learn and the moments I want to remember.</p>
        <div className="welcome-actions">
          <Link className="retro-action primary" to="/projects">Explore projects <ArrowRight size={16}/></Link>
          <Link className="retro-action" to="/resume">View résumé <ArrowUpRight size={15}/></Link>
        </div>
        <Link to="/about" className="welcome-about-link">A little more about me <ArrowUpRight size={14}/></Link>
      </div>
    </div>
  )
}

export default function WindowContent({ id }: { id: WindowId }) {
  if (id === 'welcome') return <WelcomeContent />
  const item = shortcuts.find(shortcut => shortcut.id === id)
  if (!item) return null
  return (
    <div className="preview-content">
      <PixelIcon name={id} className="preview-pixel"/>
      <h3>{item.label}</h3>
      <p>{previews[id] ?? item.description}</p>
      <Link className="retro-action primary" to={item.path}>Open full page <ArrowUpRight size={16}/></Link>
    </div>
  )
}
