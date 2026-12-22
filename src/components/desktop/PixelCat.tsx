import { useEffect, useRef, useState } from 'react'

export default function PixelCat() {
  const [happy, setHappy] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  function pet() {
    setHappy(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setHappy(false), 1300)
  }
  return (
    <button type="button" className={`pixel-cat ${happy ? 'cat-happy' : ''}`} aria-label="Pet the pixel cat" onClick={pet}>
      <svg viewBox="0 0 64 48" shapeRendering="crispEdges" aria-hidden="true">
        <path d="M13 41H57V43H13Z" fill="#25483c30"/>
        <g className="pixel-cat-tail">
          <path d="M41 29H48V36H53V32H57V24H61V34H59V39H54V42H45V38H41Z" fill="#25483c"/>
          <path d="M44 31H47V37H53V38H56V33H59V26H58V34H55V40H47V37H44Z" fill="#c4a477"/>
        </g>
        <g className="pixel-cat-body">
          <path d="M12 12H17V4H23V9H34V4H40V12H44V28H48V34H49V41H10V35H12Z" fill="#25483c"/>
          <path d="M15 14H19V7H21V12H36V7H38V14H41V30H45V38H13V35H15Z" fill="#c4a477"/>
          <path d="M19 8H21V12H19ZM36 8H38V12H36Z" fill="#c9a1a6"/>
          <path d="M23 13H26V17H23ZM29 13H32V17H29ZM16 26H20V28H16ZM35 26H40V28H35Z" fill="#8c6a43"/>
          <path d="M21 29H35V36H39V39H17V36H21Z" fill="#f2eee3"/>
          <path d="M24 25H31V27H29V29H26V27H24Z" fill="#c9a1a6"/>
          <path d="M23 29H26V30H23ZM29 29H32V30H29Z" fill="#25483c"/>
          <g className="pixel-cat-eyes"><path d="M19 19H23V23H19ZM33 19H37V23H33Z" fill="#25483c"/></g>
          <path d="M17 37H20V40H17ZM37 37H40V40H37Z" fill="#8c6a43"/>
        </g>
        <g className="pixel-cat-heart"><path d="M24 0H28V2H30V0H34V2H36V5H34V7H32V9H30V11H28V9H26V7H24V5H22V2H24Z" fill="#c9a1a6"/></g>
      </svg>
      <span aria-live="polite">{happy ? 'purr ♡' : 'pet me'}</span>
    </button>
  )
}
