import { ArrowUpRight, Download, Globe, ImageOff, Wrench } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { GithubIcon, BrandIcon } from '../components/Icons'
import { siGoogleplay } from '../components/iconData'
import { PhoneFrame } from '../components/PhoneFrame'
import { projects, type Project, type ProjectLink } from '../config/projects'
import { site } from '../config/site'

const TONE: Record<Project['tone'], string> = {
  live: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
  demo: 'border-sky/40 bg-sky/10 text-sky',
  soon: 'border-amber/40 bg-amber/10 text-amber',
  wip: 'border-violet-400/40 bg-violet-400/10 text-violet-300',
}

export function AppIcon({ project, size = 'md' }: { project: Project; size?: 'sm' | 'md' | 'lg' }) {
  const cls = size === 'lg' ? 'size-14 rounded-2xl text-2xl' : size === 'md' ? 'size-10 rounded-xl text-lg' : 'size-8 rounded-lg text-sm'
  return (
    <span className={`grid shrink-0 place-items-center font-display font-bold text-white shadow-inner ${cls}`} style={{ background: project.icon.bg }} aria-hidden="true">
      {project.icon.glyph}
    </span>
  )
}

function LinkIcon({ kind }: { kind: ProjectLink['kind'] }) {
  if (kind === 'play') return <BrandIcon icon={siGoogleplay} className="size-4" />
  if (kind === 'github') return <GithubIcon className="size-4" />
  if (kind === 'download') return <Download className="size-4" aria-hidden="true" />
  return <Globe className="size-4" aria-hidden="true" />
}

export function ProjectDetail({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="space-y-6">
      <header className="flex items-start gap-4">
        <AppIcon project={project} size="lg" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <H className="font-display text-2xl font-semibold tracking-tight text-ink">{project.title}</H>
            <span className={`chip ${TONE[project.tone]}`}>{project.status}</span>
          </div>
          <p className="mt-1 text-sm text-ink/85">{project.tagline}</p>
          {project.credit && <p className="mt-1 text-xs text-muted">{project.credit}</p>}
        </div>
      </header>

      {project.links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {project.links.map((l, i) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}>
              <LinkIcon kind={l.kind} />
              {l.label}
              <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      )}

      <p className="max-w-prose text-[0.95rem] leading-relaxed text-ink/90">{project.description}</p>

      {project.screenshots?.length ? (
        <div className="-mx-1 overflow-x-auto pb-3 scroll-slim" tabIndex={0} aria-label={`${project.title} screenshots, scroll sideways`}>
          <ul className="flex w-max gap-4 px-1">
            {project.screenshots.map((s) => (
              <li key={s.src} className="w-32 sm:w-40">
                <PhoneFrame shot={s} />
                <p className="mt-2 text-center text-xs text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-2xl border border-dashed border-line-strong p-4 text-sm text-muted">
          <ImageOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{project.noScreensNote}</p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="label mb-2">What it does</p>
          <ul className="space-y-1.5 text-sm text-ink/90">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-2">Built with</p>
          <ul className="flex flex-wrap gap-1.5 sm:max-w-[13rem]">
            {project.tech.map((t) => (
              <li key={t} className="chip font-mono !text-[0.7rem]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.disclaimer && <p className="border-t border-line pt-4 text-xs leading-relaxed text-muted">{project.disclaimer}</p>}
    </article>
  )
}

export function Toolbox() {
  return (
    <div className="space-y-6">
      <header className="flex items-start gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-bg-3 text-amber" aria-hidden="true">
          <Wrench className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">Toolbox</h3>
          <p className="mt-1 text-sm text-ink/85">What I build with, also stuck to the wall by the desk.</p>
        </div>
      </header>
      <ul className="flex flex-wrap gap-2">
        {site.skills.map((s) => (
          <li key={s} className="chip px-3.5 py-1.5 font-mono text-sm">
            {s}
          </li>
        ))}
      </ul>
      <div className="rounded-2xl border border-line bg-bg-2/70 p-4 text-sm leading-relaxed text-ink/90">
        <p className="label mb-2">How I work with AI</p>
        I use agentic AI in my workflow with Claude CLI, and I know how skills, hooks and the context window fit together. It speeds up the
        work; the engineering judgment stays mine.
      </div>
    </div>
  )
}

export const TOOLBOX_ID = 'toolbox'

/** The desktop on the computer: pick a project on the left, read about it on the right. */
export function ProjectList({ selected, onSelect }: { selected: string; onSelect: (slug: string) => void }) {
  const items = [...projects.map((p) => ({ id: p.slug, title: p.title, sub: p.status, p })), { id: TOOLBOX_ID, title: 'Toolbox', sub: 'Skills & workflow', p: null }]
  // Arrow keys move between tabs, as screen-reader users expect
  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(e.key)) return
    e.preventDefault()
    const i = items.findIndex((it) => it.id === selected)
    const n =
      e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length
    onSelect(items[n].id)
    document.getElementById(`tab-${items[n].id}`)?.focus()
  }
  return (
    <ul className="flex gap-1 md:flex-col" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKeyDown}>
      {items.map((it) => {
        const on = it.id === selected
        return (
          <li key={it.id} className="shrink-0">
            <button
              type="button"
              role="tab"
              id={`tab-${it.id}`}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              aria-controls="project-detail"
              onClick={() => onSelect(it.id)}
              className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors md:pr-3 ${on ? 'bg-white/10' : 'hover:bg-white/5'}`}
            >
              {it.p ? (
                <AppIcon project={it.p} size="sm" />
              ) : (
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-bg-3 text-amber" aria-hidden="true">
                  <Wrench className="size-4" />
                </span>
              )}
              <span className="hidden min-w-0 md:block">
                <span className="block truncate text-sm font-medium text-ink">{it.title}</span>
                <span className="block truncate text-xs text-muted">{it.sub}</span>
              </span>
              <span className="sr-only md:hidden">{it.title}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
