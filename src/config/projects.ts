// Projects shown on the computer on the desk (and in the simple view).
// Order here = order in the project browser. Every fact comes from the CV or the
// project's own repo / store page — never invent downloads, clients or numbers.

import splash from '../assets/stocklearn/00-splash.webp'
import dashboard from '../assets/stocklearn/01-dashboard.webp'
import market from '../assets/stocklearn/02-market.webp'
import portfolio from '../assets/stocklearn/03-portfolio.webp'
import history from '../assets/stocklearn/04-history.webp'
import profile from '../assets/stocklearn/05-profile.webp'
import skAttendance from '../assets/sigmakey/01-attendance.webp'
import skCalendar from '../assets/sigmakey/02-calendar.webp'
import skSwitcher from '../assets/sigmakey/03-switcher.webp'
import skNotices from '../assets/sigmakey/04-notices.webp'
import skProfile from '../assets/sigmakey/05-profile.webp'
import skSettings from '../assets/sigmakey/06-settings.webp'

export type Screenshot = { src: string; alt: string; label: string }

export type ProjectLink = { label: string; href: string; kind: 'play' | 'github' | 'download' | 'web' }

export type Project = {
  slug: string
  title: string
  tagline: string
  /** Short status shown as a badge */
  status: string
  tone: 'live' | 'demo' | 'soon' | 'wip'
  description: string
  features: string[]
  tech: string[]
  /** Who built it / who published it */
  credit?: string
  links: ProjectLink[]
  screenshots?: Screenshot[]
  /** Shown instead of screenshots when there are none */
  noScreensNote?: string
  disclaimer?: string
  /** Desktop-icon look in the project browser */
  icon: { bg: string; glyph: string }
}

export const stockLearnScreens = {
  splash: { src: splash, alt: 'StockLearn splash screen reading “StockLearn Simulator — Virtual stock market simulator”', label: 'Splash' },
  dashboard: { src: dashboard, alt: 'StockLearn dashboard showing virtual balance, portfolio value, daily profit and loss, and quick actions', label: 'Dashboard' },
  market: { src: market, alt: 'StockLearn market screen with search, market sentiment card, sector filters, and a stock listing', label: 'Market' },
  portfolio: { src: portfolio, alt: 'StockLearn portfolio screen with total invested, current value, overall profit and loss, and an allocation donut chart', label: 'Portfolio' },
  history: { src: history, alt: 'StockLearn trade history with total, winning and losing trades, best trade, and a list of simulated buy and sell orders', label: 'History' },
  profile: { src: profile, alt: 'StockLearn profile screen with virtual wallet balance, top-up button, and preference settings', label: 'Profile' },
} satisfies Record<string, Screenshot>

// Captured from a demo account. Student, guardian and school names, email and
// phone number were replaced with fictional ones before adding these files.
export const sigmaKeyScreens = {
  attendance: { src: skAttendance, alt: 'Parent app attendance screen with the selected student, overall and monthly attendance, and today’s record', label: 'Attendance' },
  calendar: { src: skCalendar, alt: 'Academic calendar marking present, absent and holiday days for the month', label: 'Calendar' },
  switcher: { src: skSwitcher, alt: 'Student switcher sheet listing two children on one guardian account', label: 'Switch student' },
  notices: { src: skNotices, alt: 'Notice board with Academic, Events and Emergency filters and an illustrated empty state', label: 'Notices' },
  profile: { src: skProfile, alt: 'Profile screen with guardian contact details and the student’s class, section and roll number', label: 'Profile' },
  settings: { src: skSettings, alt: 'Settings with switch student, theme mode, change password, privacy policy and log out', label: 'Settings' },
} satisfies Record<string, Screenshot>

export const projects: Project[] = [
  {
    slug: 'guruvo',
    title: 'Guruvo',
    tagline: 'A teacher’s app for students and their own attendance',
    status: 'Live on Google Play',
    tone: 'live',
    description:
      'Designed and developed entirely by me. Teachers see their students by class and section, mark them present, and check who is on leave or absent. They can also follow their own attendance and read notices sent by the admin.',
    features: [
      'Student lists by class and section',
      'Mark present, see leave and absences',
      'The teacher’s own attendance',
      'Notices from the school admin',
    ],
    tech: ['Flutter', 'Riverpod', 'Firebase', 'REST API'],
    credit: 'Built at Astfast Infotech',
    links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.astfast.astfast_teacher_app', kind: 'play' }],
    noScreensNote: 'Screens coming soon. Until then, the Play Store page has the latest look.',
    icon: { bg: '#4F7CFF', glyph: 'G' },
  },
  {
    slug: 'parent-apps',
    title: 'Abhivo & SIGMA KEY TECH',
    tagline: 'Parent apps for following a child’s day at school',
    status: 'Live on Google Play',
    tone: 'live',
    description:
      'Also designed and built by me. Parents see when their child reaches or leaves school, from the RFID card tap at the gate. They can read school notices, check progress reports and attendance history, and apply for leave.',
    features: [
      'Gate entry and exit from RFID card taps',
      'Attendance history and academic calendar',
      'Progress reports',
      'Leave applications',
      'Notices with Academic, Events and Emergency filters',
      'Several children under one guardian account',
    ],
    tech: ['Flutter', 'Riverpod', 'Firebase', 'REST API'],
    credit: 'Built at Astfast Infotech · SIGMA KEY TECH published by SIGMAKEY',
    links: [
      { label: 'Abhivo on Google Play', href: 'https://play.google.com/store/apps/details?id=com.astfast.parent_app', kind: 'play' },
      { label: 'SIGMA KEY TECH on Google Play', href: 'https://play.google.com/store/apps/details?id=com.school.parent.parent_app', kind: 'play' },
    ],
    screenshots: [
      sigmaKeyScreens.attendance,
      sigmaKeyScreens.calendar,
      sigmaKeyScreens.switcher,
      sigmaKeyScreens.notices,
      sigmaKeyScreens.profile,
      sigmaKeyScreens.settings,
    ],
    disclaimer:
      'Screenshots are from a SIGMA KEY TECH demo account. Student, guardian and school names have been replaced to protect privacy.',
    icon: { bg: '#10B981', glyph: 'A' },
  },
  {
    slug: 'tfn',
    title: 'TFN',
    tagline: 'Learn to trade with courses, certificates and paper trading',
    status: 'Not yet on Play Store',
    tone: 'soon',
    description:
      'Designed and developed by me. An EdTech app where learners buy trading courses, stream the lessons, finish them and earn a certificate. They can also practise paper trading: real-time stock market data with virtual money, so there’s no risk of losing real money while learning.',
    features: [
      'Buy trading courses in the app',
      'Stream lessons via Amazon CloudFront in a built-in player',
      'Certificates for completed courses',
      'Paper trading on real-time market data with virtual money',
      'Screen recording and screenshots are blocked',
    ],
    tech: ['Flutter', 'AWS CloudFront'],
    credit: 'Built at Astfast Infotech',
    links: [],
    noScreensNote: 'No screenshots here, on purpose: the app blocks screen recording and screenshots to protect its course content.',
    icon: { bg: '#F59E0B', glyph: 'T' },
  },
  {
    slug: 'stocklearn',
    title: 'StockLearn',
    tagline: 'A trading-learning app prototype',
    status: 'Free demo · Android',
    tone: 'demo',
    description:
      'I made this to show my design skills: an offline demo of an EdTech app with paper trading and pixel-perfect UI. Start with a virtual balance, browse the market, build a portfolio, and see how simulated trades play out.',
    features: [
      'Portfolio dashboard with a virtual balance',
      'Market browsing with sectors and sentiment',
      'Portfolio allocation and analytics',
      'Simulated trade history with profit and loss',
    ],
    tech: ['Flutter', 'Dart', 'Android'],
    credit: 'Personal project',
    links: [
      { label: 'Download APK', href: 'https://github.com/Riju5380/StockLearn/releases/tag/v1.0.0', kind: 'download' },
      { label: 'Source on GitHub', href: 'https://github.com/Riju5380/StockLearn', kind: 'github' },
    ],
    screenshots: [
      stockLearnScreens.dashboard,
      stockLearnScreens.market,
      stockLearnScreens.portfolio,
      stockLearnScreens.history,
      stockLearnScreens.profile,
      stockLearnScreens.splash,
    ],
    disclaimer:
      'StockLearn is a learning and demo project, not a real trading or investment platform. Figures in the app are simulated.',
    icon: { bg: '#2563EB', glyph: 'S' },
  },
  {
    slug: 'fileguru',
    title: 'FileGuru',
    tagline: 'One app to open any file on your phone',
    status: 'In progress',
    tone: 'wip',
    description:
      'Built for a problem I hit every day: every file type needs its own app, and a PPT app can’t open an MP4 or an MP3. FileGuru opens them all for free, fully offline on the device. I’m still polishing it and fixing bugs.',
    features: [
      'PDF, DOCX, XLSX, PPTX, TXT, Markdown, RTF',
      'EPUB and MOBI books, images, MP4 video, MP3 audio',
      'Works fully offline, with no network calls',
      'Pinch-zoom and page or slide navigation',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Android'],
    credit: 'Personal project',
    links: [],
    noScreensNote: 'Work in progress. Screens will land here once it’s polished.',
    icon: { bg: '#8B5CF6', glyph: 'F' },
  },
  {
    slug: 'museverse',
    title: 'MUSEVERSE',
    tagline: 'A museum you walk through as you scroll',
    status: 'Live website',
    tone: 'live',
    description:
      'A concept website for an AI-powered virtual exploration platform. Scroll and the museum doors open, you walk down a 3D hall of world landmarks, then move through seven rooms that tell the story of the project.',
    features: [
      'Scroll-driven 3D corridor in plain CSS and JavaScript',
      'Built-in audio guide with the Web Speech API',
      'Skip links and a reduced-motion grid fallback',
      'No frameworks, no build step, fast on phones',
    ],
    tech: ['HTML', 'CSS 3D', 'JavaScript', 'SVG'],
    credit: 'Personal project',
    links: [
      { label: 'Open the site', href: 'https://riju5380.github.io/museverse/', kind: 'web' },
      { label: 'Source on GitHub', href: 'https://github.com/Riju5380/museverse', kind: 'github' },
    ],
    noScreensNote: 'Best experienced live: open the site and start scrolling.',
    icon: { bg: '#E11D48', glyph: 'M' },
  },
]
