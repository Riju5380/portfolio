import { ArrowUpRight, FileDown, Phone } from 'lucide-react'
import { CopyEmailButton } from '../components/CopyEmailButton'
import { SocialIcon } from '../components/Icons'
import { site, socials } from '../config/site'

export function ContactContent() {
  return (
    <div className="space-y-6">
      <p className="text-[0.95rem] leading-relaxed text-ink/90">{site.contact.body}</p>
      <div className="rounded-2xl border border-line bg-bg-2/70 p-5">
        <p className="label">Email me</p>
        <a href={`mailto:${site.email}`} className="mt-2 block break-all font-display text-xl font-semibold text-ink underline decoration-amber/50 underline-offset-4 hover:decoration-amber sm:text-2xl">
          {site.email}
        </a>
        <div className="mt-4 flex flex-wrap gap-2">
          <CopyEmailButton email={site.email} />
          <a href={`${import.meta.env.BASE_URL}${site.cvFile}`} download className="btn btn-primary">
            <FileDown className="size-4" aria-hidden="true" />
            Download CV
            <span className="sr-only">(PDF)</span>
          </a>
        </div>
      </div>
      <a href={site.phone.href} className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-2/70 p-4 transition-colors hover:border-amber/50">
        <Phone className="size-5 text-ink" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-ink">Call me</span>
          <span className="block text-xs text-muted">{site.phone.label}</span>
        </span>
        <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-amber" aria-hidden="true" />
      </a>
      <ul className="grid gap-2">
        {socials
          .filter((s) => s.key !== 'email')
          .map((s) => (
            <li key={s.key}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-2/70 p-4 transition-colors hover:border-amber/50"
              >
                <SocialIcon name={s.key} className="size-5 text-ink" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-ink">{s.label}</span>
                  <span className="block truncate text-xs text-muted">{s.handle}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-amber" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
      </ul>
    </div>
  )
}
