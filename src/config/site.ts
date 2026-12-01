import type { GameCover } from '../art/gameCovers'

// Single source of truth for personal info, links, and copy.
// Every fact here comes from Srijit's CV. Edit values here — the room and the
// simple view both read from this file.

export const site = {
  name: 'Srijit Santra',
  firstName: 'Srijit',
  wordmark: 'SS.',
  role: 'App Developer',
  location: 'Kolkata, West Bengal',
  email: 'srijitsantra904@gmail.com',
  phone: { label: '+91 98830 45957', href: 'tel:+919883045957' },
  /** Replace public/Srijit_Santra_CV.pdf to update the CV (keep the same file name). */
  cvFile: 'Srijit_Santra_CV.pdf',

  welcome: {
    title: 'Welcome to my room.',
    body: 'I’m Srijit Santra, an app developer. Look around: everything in here tells part of my story.',
  },

  // The window
  about: {
    title: 'Hi, I’m Srijit.',
    subtitle: 'App developer · Kolkata',
    paragraphs: [
      'I like making creative apps, and I like them pixel perfect.',
      'I started out as a machine learning engineer, building lightweight ML models for specific tasks. Then I moved into app development. For the past year I’ve been building mobile apps for the company I work at, and to solve my own everyday problems.',
      'AI is part of how I work. I use agentic tools like Claude CLI and know my way around skills, hooks and context windows. The decisions about what to build and how it should feel stay with me.',
    ],
    facts: [
      { label: 'Currently', value: 'Mobile App Developer at Astfast Infotech' },
      { label: 'Based in', value: 'Kolkata, West Bengal' },
      { label: 'Open to', value: 'Relocation or remote work' },
      { label: 'Main stack', value: 'Flutter · Riverpod · Firebase' },
    ],
  },

  // The bed: what Srijit dreams about when he's not building apps
  dreams: {
    title: 'What I dream about',
    intro: 'When I’m not building apps, this is where my head is.',
    items: [
      { id: 'rides', title: 'Bike riding', note: 'Weekend rides, out on the road once the week is done.' },
      { id: 'games', title: 'Playing games', note: 'My favourites sit on the shelf by the bed.' },
      { id: 'photography', title: 'Photography', note: 'Chasing good light and small details.' },
    ],
  },
  // Favourite games, shown as cases on the shelf by the bed
  // Cover art is original (src/art/gameCovers.ts), not the official box art.
  games: [
    { title: 'Red Dead Redemption 2', short: ['RED DEAD', 'REDEMPTION', 'II'], art: 'western-red', ink: '#fbe9cf' },
    { title: 'The Last of Us Part II', short: ['THE LAST', 'OF US', 'PART II'], art: 'overgrown-city', ink: '#eef6ea' },
    { title: 'Red Dead Redemption', short: ['RED DEAD', 'REDEMPTION'], art: 'western-sepia', ink: '#fff4df' },
  ] satisfies GameCover[],

  // The wall — oldest first
  journey: [
    {
      kind: 'education',
      when: 'Passed 2022',
      place: 'S.S. Patna High School',
      title: 'Higher Secondary · Science (PCMB)',
      detail: 'H.S. 89% · Matric 75%',
    },
    {
      kind: 'education',
      when: '2022 – 2026',
      place: 'Brainware University',
      title: 'B.Tech · Computer Science & Engineering',
      detail: 'CGPA 9.0',
    },
    {
      kind: 'career',
      when: 'Jul – Sep 2025',
      place: 'Techno Exponent',
      title: 'ML Engineer Intern',
      detail: 'Built ML models for specific jobs: broken-bone detection from X-ray images, and estimating an electric car’s range from data the user provides.',
    },
    {
      kind: 'career',
      when: 'Apr 2026 – Present',
      place: 'Astfast Infotech Pvt. Ltd.',
      title: 'Mobile App Developer',
      detail: 'Two school management systems with separate apps for parents and teachers, and an EdTech app with AWS CloudFront video streaming and a paper-trading section.',
    },
  ],

  skills: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'REST API', 'Laravel', 'Git', 'Claude CLI'],

  // The door
  contact: {
    title: 'Thanks for visiting.',
    body: 'Have an app idea, a role, or just want to say hi? My door is always open.',
  },
} as const

export type JourneyItem = (typeof site.journey)[number]

export type SocialKey = 'email' | 'github' | 'linkedin' | 'instagram'

export const socials: { key: SocialKey; label: string; handle: string; href: string }[] = [
  { key: 'email', label: 'Email', handle: site.email, href: `mailto:${site.email}` },
  { key: 'github', label: 'GitHub', handle: '@Riju5380', href: 'https://github.com/Riju5380' },
  { key: 'linkedin', label: 'LinkedIn', handle: 'in/srijit-santra', href: 'https://www.linkedin.com/in/srijit-santra/' },
  { key: 'instagram', label: 'Instagram', handle: '@srijit_santra', href: 'https://instagram.com/srijit_santra' },
]

export const githubUrl = 'https://github.com/Riju5380'
