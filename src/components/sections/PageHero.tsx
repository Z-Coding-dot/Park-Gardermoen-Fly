import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface PageHeroProps {
  title: string
  description: string
  eyebrow?: string
  actionLabel?: string
  actionHref?: string
}

export function PageHero({
  title,
  description,
  eyebrow = 'Parkering ved Gardermoen',
  actionLabel = 'Planlegg parkering',
  actionHref = '/bestill',
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#f1f5ef] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#dce8d9] sm:size-[560px]" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e2ebe0] sm:size-[440px]" />
      <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#dbe5d8] bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-[#17723d] shadow-sm">
          <span className="size-2 rounded-full bg-[#20a65a]" />{eyebrow}
        </div>
        <h1 className="mt-6 max-w-[900px] text-4xl font-extrabold leading-[1.05] tracking-[-.05em] text-[#102b27] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-[700px] text-base leading-7 text-[#5f7168] sm:text-lg sm:leading-8">{description}</p>
        <Link to={actionHref} className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#138347] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-18px_rgba(19,131,71,.8)] transition hover:-translate-y-0.5 hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/25">
          {actionLabel}<ArrowRight size={17} />
        </Link>
      </div>
    </section>
  )
}
