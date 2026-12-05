import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business } from '../../config/business'

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-gradient-to-r from-[#edf4ef] to-white">
      <div className="mx-auto grid min-h-[560px] max-w-[1180px] items-center md:grid-cols-2">
        <div className="px-5 py-12 md:px-10 md:py-16">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-green">Parkering ved Gardermoen</div>
          <h1 className="mt-4 max-w-xl font-heading text-5xl leading-[0.98] tracking-tight text-brand-navy md:text-7xl">{business.homeTitle}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-muted">{business.homeDescription}</p>
          <div className="mt-7 grid max-w-[620px] gap-3 rounded-lg border border-brand-border bg-white p-4 shadow-[0_12px_32px_#062a5712] sm:grid-cols-[1fr_1fr_auto]">
            <label className="flex flex-col gap-1.5 text-xs font-bold" htmlFor="departure">
              Avreise
              <input id="departure" className="min-h-11 rounded-md border border-brand-border px-3" type="date" />
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-bold" htmlFor="return">
              Retur
              <input id="return" className="min-h-11 rounded-md border border-brand-border px-3" type="date" />
            </label>
            <Link className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-green px-5 font-bold text-white" to="/bestill">
              Bestill <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="h-80 bg-cover bg-center md:h-[560px]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85')" }} role="img" aria-label="Fly og parkeringsmiljø" />
      </div>
    </section>
  )
}
