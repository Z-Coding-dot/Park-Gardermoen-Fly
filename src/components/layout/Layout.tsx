import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { business } from '../../config/business'
import { ScrollToTop } from './ScrollToTop'

const links = [
  ['Priser', '/priser'],
  ['Tjenester', '/tjenester'],
  ['Slik fungerer det', '/slik-fungerer-det'],
  ['Spørsmål og svar', '/faq'],
  ['Logg inn', '/logg-inn'],
] as const

export function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-[#173a2d]">
      <header className="sticky top-0 z-50 border-b border-[#e9ede7] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex shrink-0 items-center" aria-label="Park Gardemoen Fly – forsiden" onClick={() => setOpen(false)}>
            <img src={business.logo} alt="Park Gardemoen Fly" className="h-[42px] w-auto object-contain sm:h-[52px]" />
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Hovednavigasjon">
            {links.map(([label, href]) => <NavLink key={href} to={href} className={({ isActive }) => `text-[13px] font-semibold transition-colors hover:text-[#168348] ${isActive ? 'text-[#168348]' : 'text-[#455b51]'}`}>{label}</NavLink>)}
          </nav>
          <Link to="/bestill" className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#138347] px-5 py-3 text-[13px] font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/20 sm:inline-flex">Bestill parkering <ArrowRight size={16} /></Link>
          <button type="button" className="grid size-11 shrink-0 place-items-center rounded-lg border border-[#e2e9e1] text-[#183a2d] transition hover:bg-[#f4f7f2] focus:outline-none focus:ring-4 focus:ring-[#138347]/15 lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Lukk meny' : 'Åpne meny'}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {open && <nav className="absolute left-0 right-0 top-full border-b border-[#e4eae2] bg-white px-5 pb-6 pt-3 shadow-lg sm:px-8 lg:hidden" aria-label="Mobilnavigasjon">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-1">
            {links.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-3 py-3 text-sm font-semibold ${isActive ? 'bg-[#f0f6ef] text-[#168348]' : 'text-[#455b51] hover:bg-[#f7f9f6]'}`}>{label}</NavLink>)}
            <Link to="/bestill" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#138347] px-5 py-3.5 text-sm font-bold text-white">Bestill parkering <ArrowRight size={17} /></Link>
          </div>
        </nav>}
      </header>

      <main><Outlet /></main>
      <ScrollToTop />

      <footer className="bg-[#112d25] px-5 pb-6 pt-14 text-white sm:px-8 sm:pt-16 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr]">
          <div>
            <Link to="/" className="inline-flex text-lg font-extrabold tracking-tight text-white">Park <span className="ml-1 text-[#8fd09f]">Gardemoen</span> <span className="ml-1">Fly</span></Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">Informasjon om parkering ved Oslo lufthavn Gardermoen.</p>
          </div>
          <div><h2 className="text-xs font-bold uppercase tracking-[.14em] text-white/45">Utforsk</h2><div className="mt-4 flex flex-col items-start gap-3">{links.map(([label, href]) => <Link key={href} to={href} className="text-sm text-white/75 transition hover:text-white">{label}</Link>)}</div></div>
          <div><h2 className="text-xs font-bold uppercase tracking-[.14em] text-white/45">Kom i gang</h2><Link to="/bestill" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#a5ddb1] transition hover:text-white">Planlegg parkering <ArrowRight size={15} /></Link><p className="mt-3 max-w-xs text-xs leading-5 text-white/45">Ingen reservasjon sendes fra nettsiden.</p></div>
        </div>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 pt-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} {business.name}</span><span>Parkering ved Gardermoen</span></div>
      </footer>
    </div>
  )
}
