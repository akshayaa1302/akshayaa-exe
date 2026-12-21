// Keep your personal details and photographs here, separately from the page layout.
// Use paths such as "/images/about/portrait.webp" after putting the files in public/images/about.
export interface ScrapImage {
  src?: string
  alt: string
  caption: string
}
export interface JourneyEntry {
  year: string
  title: string
  text: string
  photo: ScrapImage
}

export const about = {
  name: 'Akshayaa',
  portrait: {
    alt: 'Portrait of Akshayaa',
    caption: 'a little piece of me ♡',
  } as ScrapImage,
  intro: [
    "Hi, I’m Akshayaa, a final-year Diploma in Information Technology student at Singapore Polytechnic.",
    "This is where I collect the different parts of my poly journey — the things I build, the people and experiences that shape me, and the little moments I want to keep.",
  ],
  education: { school: 'Singapore Polytechnic', course: 'Diploma in Information Technology', status: 'Final year' },
  aspiration: 'I hope to continue studying computing and information systems, and to build technology that makes everyday work and life easier.',
  // Add a public, reviewed résumé path here when you have one.
  resumeFile: '' as string,
}

export const journey: JourneyEntry[] = [
  {
    year: 'Year 1',
    title: 'The first pages',
    text: 'A space for the beginnings of my poly journey, my first projects and the memories I want to keep.',
    photo: { alt: 'Year 1 memory', caption: 'the beginning' },
  },
  {
    year: 'Year 2',
    title: 'Finding my feet',
    text: 'A space for the projects, friendships and experiences from my second year.',
    photo: { alt: 'Year 2 memory', caption: 'little moments' },
  },
  {
    year: 'Year 3',
    title: 'One more chapter',
    text: 'My final year brings together internship, leadership, my portfolio and preparing for the next chapter.',
    photo: { alt: 'Year 3 memory', caption: 'still growing' },
  },
]

export const lifeNotes = [
  { title: 'DanceSport', role: 'President & Secretary', text: 'Dance and club leadership are part of my life beyond computing.', photo: { alt: 'DanceSport memory', caption: 'my dance family' } as ScrapImage },
  { title: 'Krav Maga', role: 'CCA', text: 'Another part of my poly experience, away from the computer screen.', photo: { alt: 'Krav Maga memory', caption: 'outside my comfort zone' } as ScrapImage },
  { title: 'SOCA', role: 'Subcommittee Member', text: 'My experience with the School of Computing Ambassadors.', photo: { alt: 'SOCA memory', caption: 'people & experiences' } as ScrapImage },
]

export const skillNotes = [
  { title: 'Building websites', text: 'React, TypeScript, HTML, CSS and Vite' },
  { title: 'Programming & data', text: 'Java, C#, .NET and SQL' },
  { title: 'Design & collaboration', text: 'Figma, Git and GitHub' },
  { title: 'Currently learning', text: 'Interactive frontend development, responsive design and portfolio development' },
]
