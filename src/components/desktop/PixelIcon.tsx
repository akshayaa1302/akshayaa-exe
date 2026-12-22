import type { WindowId } from '../../types/desktop'

type IconName = WindowId | 'start'

const ink = '#25483C'
const cream = '#F2EEE3'
const sage = '#A5B39A'
const rose = '#C9A1A6'
const tan = '#C4A477'
const lilac = '#B7A9CA'

/** Original 24 × 24 pixel-grid illustrations, not borrowed OS icons. */
export default function PixelIcon({ name, className = '' }: { name: IconName; className?: string }) {
  let artwork
  switch (name) {
    case 'welcome':
    case 'start':
      artwork = <>
        <path d="M3 3H21V17H15V20H19V22H5V20H9V17H3Z" fill={ink}/>
        <path d="M5 5H19V15H5Z" fill={cream}/>
        <path d="M7 7H17V13H7Z" fill={sage}/>
        <path d="M8 8H10V10H12V11H10V13H8V11H10V10H8ZM13 12H16V13H13Z" fill={ink}/>
        <path d="M5 16H19V17H5ZM10 20H14V21H10Z" fill={tan}/>
      </>
      break
    case 'about':
      artwork = <>
        <path d="M3 2H19V4H21V22H3Z" fill={ink}/>
        <path d="M5 4H17V6H19V20H5Z" fill={cream}/>
        <path d="M7 6H17V15H7Z" fill={rose}/>
        <path d="M10 7H14V8H15V12H14V13H10V12H9V8H10Z" fill={tan}/>
        <path d="M9 7H15V10H13V9H9Z" fill={ink}/>
        <path d="M8 15H16V18H8Z" fill={sage}/>
        <path d="M7 19H15V20H7Z" fill={ink}/>
      </>
      break
    case 'projects':
      artwork = <>
        <path d="M2 5H10V7H22V21H2Z" fill={ink}/>
        <path d="M4 7H9V9H20V19H4Z" fill={tan}/>
        <path d="M4 10H20V12H4Z" fill={cream}/>
        <path d="M8 3H18V12H8Z" fill={ink}/>
        <path d="M9 4H17V11H9Z" fill={cream}/>
        <path d="M11 6H15V7H11ZM11 8H16V9H11Z" fill={sage}/>
        <path d="M6 15H10V17H6Z" fill={ink}/>
      </>
      break
    case 'experience':
      artwork = <>
        <path d="M8 2H16V6H21V8H23V20H21V22H3V20H1V8H3V6H8Z" fill={ink}/>
        <path d="M10 4H14V6H10Z" fill={cream}/>
        <path d="M3 8H21V13H3Z" fill={tan}/>
        <path d="M3 15H21V20H3Z" fill={tan}/>
        <path d="M10 12H14V16H10Z" fill={cream}/>
        <path d="M11 13H13V15H11Z" fill={ink}/>
      </>
      break
    case 'life':
      artwork = <>
        <path d="M4 2H20V4H22V22H2V4H4Z" fill={ink}/>
        <path d="M4 4H20V20H4Z" fill={cream}/>
        <path d="M6 6H18V16H6Z" fill={lilac}/>
        <path d="M7 13H9V11H11V9H13V11H15V13H17V16H7Z" fill={sage}/>
        <path d="M15 7H17V9H15Z" fill={cream}/>
        <path d="M8 18H16V19H8Z" fill={rose}/>
        <path d="M1 5H7V7H1Z" fill={tan}/>
      </>
      break
    case 'skills':
      artwork = <>
        <path d="M2 4H22V20H2Z" fill={ink}/>
        <path d="M4 6H20V18H4Z" fill={sage}/>
        <path d="M4 6H20V8H4Z" fill={cream}/>
        <path d="M6 6H7V7H6ZM8 6H9V7H8Z" fill={ink}/>
        <path d="M8 10H6V12H4V14H6V16H8V14H7V12H8ZM16 10H18V12H20V14H18V16H16V14H17V12H16ZM13 9H15V11H14V13H13V15H12V17H10V15H11V13H12V11H13Z" fill={ink}/>
      </>
      break
    case 'resume':
      artwork = <>
        <path d="M5 2H16V4H18V6H20V22H5Z" fill={ink}/>
        <path d="M7 4H14V8H18V20H7Z" fill={cream}/>
        <path d="M15 5H16V6H17V7H15Z" fill={sage}/>
        <path d="M9 7H12V10H9Z" fill={rose}/>
        <path d="M9 12H16V13H9ZM9 15H16V16H9ZM9 18H14V19H9Z" fill={ink}/>
        <path d="M3 1H8V3H3Z" fill={tan}/>
      </>
      break
    case 'contact':
      artwork = <>
        <path d="M2 5H22V20H2Z" fill={ink}/>
        <path d="M4 7H20V18H4Z" fill={cream}/>
        <path d="M4 8H6V10H8V12H10V14H14V12H16V10H18V8H20V10H18V12H16V14H14V16H10V14H8V12H6V10H4Z" fill={tan}/>
        <path d="M10 11H12V12H13V11H15V14H14V15H13V16H12V15H11V14H10Z" fill={rose}/>
      </>
      break
    case 'music':
      artwork = <>
        <path d="M2 2H22V22H2Z" fill={ink}/>
        <path d="M4 4H20V20H4Z" fill={lilac}/>
        <path d="M8 5H16V7H19V17H16V19H8V17H5V7H8Z" fill={ink}/>
        <path d="M10 9H14V15H10Z" fill={tan}/>
        <path d="M11 11H13V13H11Z" fill={cream}/>
      </>
      break
    case 'wallpaper':
      artwork = <>
        <path d="M2 3H22V19H15V21H9V19H2Z" fill={ink}/>
        <path d="M4 5H20V17H4Z" fill={sage}/>
        <path d="M6 7H9V10H6Z" fill={tan}/>
        <path d="M4 15H7V12H10V9H13V12H16V14H20V17H4Z" fill={cream}/>
        <path d="M4 15H7V12H10V15H13V17H4Z" fill={ink}/>
      </>
      break
    case 'notes':
      artwork = <>
        <path d="M3 3H21V17H19V19H17V21H3Z" fill={ink}/>
        <path d="M5 5H19V16H16V19H5Z" fill="#E1CA9E"/>
        <path d="M16 17H18V18H17V19H16Z" fill={tan}/>
        <path d="M7 8H16V9H7ZM7 11H16V12H7ZM7 14H12V15H7Z" fill={ink}/>
        <path d="M8 2H16V5H8Z" fill={rose}/>
      </>
      break
  }
  return <svg className={className} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">{artwork}</svg>
}
