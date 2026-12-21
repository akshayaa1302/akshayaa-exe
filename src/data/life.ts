import type { LifeAlbum, LifePhoto } from '../types/life'

// These are photo slots, not claims about particular events or photographs.
// Add your own approved photo paths, dates, captions and personal reflections here.
const slot = (id: string, alt: string, caption: string): LifePhoto => ({ id, alt, caption })

export const lifeAlbums: LifeAlbum[] = [
  {
    id: 'dancesport-family', title: 'My DanceSport family', tone: 'rose',
    description: 'A place for the people, friendships and memories from DanceSport.',
    photos: [
      slot('group', 'DanceSport group photograph', 'the dance family'),
      slot('practice', 'Dance practice photograph', 'practice memories'),
      slot('together', 'DanceSport club memory', 'little moments together'),
    ],
  },
  {
    id: 'performances', title: 'Performances & competitions', tone: 'lilac',
    description: 'A chapter for the stage, rehearsals and the moments surrounding performances.',
    photos: [
      slot('stage', 'Performance photograph', 'on stage'),
      slot('rehearsal', 'Rehearsal photograph', 'behind the scenes'),
      slot('competition', 'Competition memory', 'a moment to remember'),
    ],
  },
  {
    id: 'exco', title: 'EXCO experiences', tone: 'tan',
    description: 'Memories from my time as DanceSport President and Secretary.',
    photos: [
      slot('exco-team', 'EXCO team photograph', 'the team'),
      slot('planning', 'Club planning memory', 'behind the scenes'),
      slot('event', 'EXCO event photograph', 'a little chapter of leadership'),
    ],
  },
  {
    id: 'krav-maga', title: 'Krav Maga', tone: 'sage',
    description: 'A little space for my Krav Maga CCA experience.',
    photos: [
      slot('training', 'Krav Maga training photograph', 'training moments'),
      slot('group', 'Krav Maga group photograph', 'the people'),
      slot('memory', 'Krav Maga memory', 'something different'),
    ],
  },
  {
    id: 'soca', title: 'SOCA', tone: 'lilac',
    description: 'My memories with the School of Computing Ambassadors.',
    photos: [
      slot('team', 'SOCA team photograph', 'the ambassadors'),
      slot('event', 'SOCA event memory', 'little experiences'),
      slot('together', 'SOCA group memory', 'the people I met'),
    ],
  },
  {
    id: 'year-1', title: 'Year 1 memories', tone: 'tan',
    description: 'A chapter to fill with the beginnings of my poly journey.',
    photos: [
      slot('first', 'Year 1 photograph', 'the first pages'),
      slot('campus', 'Year 1 campus memory', 'around school'),
      slot('moment', 'Year 1 personal memory', 'a little memory'),
    ],
  },
  {
    id: 'year-2', title: 'Year 2 memories', tone: 'sage',
    description: 'A chapter for the people, projects and moments from my second year.',
    photos: [
      slot('campus', 'Year 2 campus photograph', 'another year'),
      slot('friends', 'Year 2 friends photograph', 'with friends'),
      slot('moment', 'Year 2 personal memory', 'the little things'),
    ],
  },
  {
    id: 'year-3', title: 'Year 3 memories', tone: 'rose',
    description: 'A chapter for the final stretch of my diploma and everything I want to remember.',
    photos: [
      slot('final-year', 'Year 3 photograph', 'one more chapter'),
      slot('school', 'Final-year school memory', 'around school'),
      slot('moment', 'Year 3 personal memory', 'still growing'),
    ],
  },
  {
    id: 'school-friends', title: 'School friends', tone: 'lilac',
    description: 'A space for the friendships that are part of my poly story.',
    photos: [
      slot('friends', 'School friends group photograph', 'the people'),
      slot('hangout', 'School friends outing photograph', 'little adventures'),
      slot('memory', 'School friendship memory', 'a moment to keep'),
    ],
  },
  {
    id: 'little-moments', title: 'Random little moments', tone: 'tan',
    description: 'For the small, unplanned things I want to remember, too.',
    photos: [
      slot('everyday', 'Everyday memory photograph', 'the ordinary days'),
      slot('unexpected', 'Random little memory', 'a little surprise'),
      slot('favourite', 'Personal favourite photograph', 'just because'),
    ],
  },
]
