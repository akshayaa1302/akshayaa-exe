import type { ExperienceEntry, RecognitionEntry } from '../types/experience'

// The entries are grouped by type, not a claimed chronological order.
// Supply confirmed dates and a public-approved employer name before publishing.
export const professionalExperience: ExperienceEntry[] = [
  {
    id: 'internship',
    organisation: 'Application Maintenance Internship',
    roles: ['Information Technology Intern'],
    summary: 'My internship has given me experience with application support, reporting workflows and the practical side of software development.',
    contributions: [
      'Investigating application and data issues, and supporting testing and documentation.',
      'Working on automation projects for daily and monthly reporting.',
      'Exploring automation of user-list preparation.',
    ],
    projectIds: ['daily-report-generator', 'monthly-report-generator', 'userlist-automation'],
    // outcomes: ['Only add a verified outcome approved for public disclosure.'],
  },
]

export const leadershipExperience: ExperienceEntry[] = [
  {
    id: 'dancesport',
    organisation: 'DanceSport',
    roles: ['President', 'Secretary'],
    summary: 'My DanceSport journey has included two EXCO roles. It is a part of my poly experience where creativity, teamwork and leadership come together.',
    // Add actual role-specific responsibilities, event dates, approved photos and evidence.
  },
  {
    id: 'soca',
    organisation: 'School of Computing Ambassadors (SOCA)',
    roles: ['Subcommittee Member'],
    summary: 'My involvement with the School of Computing Ambassadors is another part of my journey beyond academic projects.',
  },
]

export const otherInvolvement: ExperienceEntry[] = [
  {
    id: 'krav-maga',
    organisation: 'Krav Maga',
    roles: ['CCA participant'],
    summary: 'A different side of my co-curricular life, separate from computing and DanceSport.',
  },
]

// Add awards/certifications only after confirming the exact title, issuer and date.
// No awards or certification completion are claimed at this stage.
export const recognitions: RecognitionEntry[] = []
