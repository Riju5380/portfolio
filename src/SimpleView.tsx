import { Bed, Box, DoorOpen, Link2, Milestone, Monitor, Sun } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { projects } from './config/projects'
import { site } from './config/site'
import { AboutContent } from './content/About'
import { ContactContent } from './content/Contact'
import { DreamsContent } from './content/Dreams'
import { JourneyContent } from './content/Journey'
import { ProjectDetail, Toolbox } from './content/Projects'

const YEAR = new Date().getFullYear()

function Section({ id, icon, eyebrow, title, children }: { id: string; icon: ReactNode; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t border-line py-14 sm:py-20">
      <p className="label flex items-center gap-2 !text-amber">
        {icon}
        {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

/** The whole room as a plain, scrolling page — for reduced motion, no WebGL, or anyone who prefers it. */
export function SimpleView({ onRoom, canRoom }: { onRoom: () => void; canRoom: boolean }) {
  const ic = 'size-3.5'
  // The page renders after load, so the browser can't jump to a #hash by itself.
  useEffect(() => {
    if (!location.hash || location.hash === '#simple') return
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [])
  return (
    <div className="min-h-svh bg-bg">
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-bg focus:translate-y-0">
        Skip to content
      </a>
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 pt-6 sm:px-6">
        <span className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-amber font-display text-sm font-bold text-[#1c130b]">{site.wordmark}</span>
          <span className="font-display font-semibold text-ink">{site.name}</span>
        </span>
        {canRoom && (
          <button type="button" onClick={onRoom} className="btn btn-ghost !py-2 text-xs">
            <Box className="size-4" aria-hidden="true" />
            Enter the 3D room
          </button>
        )}
      </header>
      <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-4 outline-none sm:px-6">
        <div className="py-16 sm:py-24">
          <p className="label">{site.role} · {site.location}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">{site.about.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">I’m {site.name}, an app developer in {site.location}, building pixel-perfect mobile apps with Flutter. Open to relocation or remote work.</p>
          <nav aria-label="Sections" className="mt-8 flex flex-wrap gap-2">
            {[
              ['about', 'About'],
              ['dreams', 'Dreams'],
              ['journey', 'Journey'],
              ['projects', 'Projects'],
              ['contact', 'Contact'],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="chip hover:border-amber/60">
                {label}
              </a>
            ))}
          </nav>
        </div>
        <Section id="about" icon={<Sun className={ic} aria-hidden="true" />} eyebrow="The window" title="About me">
          <AboutContent />
        </Section>
        <Section id="dreams" icon={<Bed className={ic} aria-hidden="true" />} eyebrow="The bed" title={site.dreams.title}>
          <DreamsContent />
        </Section>
        <Section id="journey" icon={<Milestone className={ic} aria-hidden="true" />} eyebrow="The journey wall" title="The journey so far">
          <JourneyContent />
        </Section>
        <Section id="projects" icon={<Monitor className={ic} aria-hidden="true" />} eyebrow="The desk" title="Projects">
          <div className="space-y-14">
            {projects.map((p) => (
              <div key={p.slug} id={p.slug} className="relative scroll-mt-6 rounded-3xl border border-line bg-bg-2/60 p-5 sm:p-7">
                <a
                  href={`#${p.slug}`}
                  onClick={() => navigator.clipboard?.writeText(`${location.origin}${location.pathname}#${p.slug}`).catch(() => {})}
                  className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full p-1.5 text-xs text-muted hover:text-amber sm:top-5 sm:right-5"
                  title="Link to this project (copied on click)"
                >
                  <Link2 className="size-4" aria-hidden="true" />
                  <span className="sr-only">Link to {p.title}</span>
                </a>
                <ProjectDetail project={p} />
              </div>
            ))}
            <div className="rounded-3xl border border-line bg-bg-2/60 p-5 sm:p-7">
              <Toolbox />
            </div>
          </div>
        </Section>
        <Section id="contact" icon={<DoorOpen className={ic} aria-hidden="true" />} eyebrow="The door" title={site.contact.title}>
          <ContactContent />
        </Section>
        <footer className="border-t border-line py-10 text-center text-xs text-muted">
          © {YEAR} {site.name} · Thanks for stopping by.
        </footer>
      </main>
    </div>
  )
}
