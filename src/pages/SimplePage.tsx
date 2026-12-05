import { ArrowRight, CalendarDays, CircleParking, Info, MapPin } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { business } from '../config/business'
import { formatPrice, highSeasonNote, parkingPrices } from '../data/pricing'
import { faqCategories } from '../data/faqs'

interface SimplePageProps { title: string }

const processSteps = [
  ['01', 'Velg datoer', 'Oppgi avreise- og returdato for parkeringsperioden.'],
  ['02', 'Legg inn opplysninger', 'Fyll ut kontaktinformasjon og registreringsnummer.'],
  ['03', 'Se gjennom', 'Kontroller opplysningene samlet i forhåndsvisningen.'],
]

export function SimplePage({ title }: SimplePageProps) {
  const { pathname } = useLocation()
  const isPrice = pathname === '/priser'
  const isHow = pathname === '/slik-fungerer-det'
  const isFaq = pathname === '/faq'
  const isContact = pathname === '/kontakt'
  const isTerms = pathname === '/vilkar'
  const isNews = pathname === '/aktuelt'
  const isServices = pathname === '/tjenester'

  let intro = 'Vi viser oppdatert informasjon her så snart virksomheten har bekreftet detaljene.'
  if (isPrice) intro = 'Velg parkeringsvarighet for å se prisstatus. Beløp publiseres først når en oppdatert prisliste er bekreftet.'
  else if (isHow) intro = 'Bestillingsforhåndsvisningen tar deg gjennom reiseperiode, bilopplysninger og en samlet gjennomgang.'
  else if (isFaq) intro = 'Svar på spørsmål om bestillingsflyten og informasjonen som vises på denne nettsiden.'
  else if (isContact) intro = 'Kontaktinformasjon publiseres her når telefonnummer, e-post og adresse er bekreftet.'
  else if (isTerms) intro = 'Gjeldende parkeringsvilkår og personverninformasjon må godkjennes av virksomheten før publisering.'
  else if (isNews) intro = 'Her kommer nyheter og oppdateringer fra Park Gardemoen Fly når det finnes bekreftet innhold.'
  else if (isServices) intro = 'Se informasjon om parkering. Tilleggstjenester vises først når virksomhetens tilbud er bekreftet.'

  return (
    <>
      <section className="bg-[#f2f5ef] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce5d8] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-[#17723d]"><span className="size-2 rounded-full bg-[#20a65a]" /> Parkering ved Gardermoen</div>
          <div className="grid gap-6 md:grid-cols-[1fr_.65fr] md:items-end">
            <div><h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-.05em] text-[#102b27] sm:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-base leading-7 text-[#5f7168] sm:text-lg">{intro}</p></div>
            <Link to="/bestill" className="inline-flex w-fit items-center gap-3 rounded-lg bg-[#138347] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/25">Planlegg parkering <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          {isPrice && <><div className="mb-7 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><CircleParking size={20} /></span><div><h2 className="text-xl font-bold text-[#173a2d]">Pris etter parkeringsperiode</h2><p className="mt-1 text-sm text-[#728178]">Prisene vises i norske kroner.</p></div></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{parkingPrices.map((item) => <div key={item.days} className="rounded-xl border border-[#e4eae3] bg-white p-5"><p className="text-sm font-semibold text-[#708078]">{item.days} {item.days === 1 ? 'dag' : 'dager'}</p><p className="mt-2 text-lg font-bold text-[#173a2d]">{formatPrice(item.priceNok)}</p>{item.highSeasonPriceNok !== null && <p className="mt-2 text-sm text-[#718078]">Høysesong: <strong className="text-[#173a2d]">{formatPrice(item.highSeasonPriceNok)}</strong></p>}</div>)}</div><p className="mt-5 flex items-start gap-2 text-sm leading-6 text-[#77857d]"><Info size={17} className="mt-0.5 shrink-0 text-[#168348]" />{highSeasonNote}</p></>}

          {isHow && <div className="grid gap-4 md:grid-cols-3">{processSteps.map(([number, heading, text]) => <article key={number} className="rounded-2xl border border-[#e4eae3] bg-[#fafbf9] p-6 sm:p-8"><span className="font-mono text-sm font-bold tracking-widest text-[#168348]">{number}</span><h2 className="mt-7 text-xl font-bold text-[#173a2d]">{heading}</h2><p className="mt-3 text-sm leading-6 text-[#6b7a72]">{text}</p></article>)}</div>}

          {isFaq && <div className="mx-auto max-w-3xl space-y-10">{faqCategories.map((category) => <section key={category.id}><h2 className="mb-3 text-xl font-bold text-[#173a2d]">{category.title}</h2><div className="divide-y divide-[#e7ece6] border-y border-[#e7ece6]">{category.items.map(({ question, answer }) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-[#173a2d]">{question}<span className="text-xl font-normal text-[#168348] transition group-open:rotate-45">+</span></summary><p className="pt-3 pr-8 text-sm leading-6 text-[#687970]">{answer}</p></details>)}</div></section>)}</div>}

          {isServices && <div className="grid gap-5 md:grid-cols-2"><article className="rounded-2xl bg-[#16372c] p-7 text-white sm:p-9"><span className="grid size-12 place-items-center rounded-xl bg-white/10 text-[#a6ddb2]"><CircleParking size={22} /></span><h2 className="mt-5 text-2xl font-bold">Parkering ved Gardermoen</h2><p className="mt-3 max-w-lg text-sm leading-6 text-white/70">Start med å velge datoene for parkeringsperioden. Gå gjennom bilopplysningene i en ryddig forhåndsvisning.</p><Link to="/bestill" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#9bd7a9] px-5 py-3 text-sm font-bold text-[#143526]">Planlegg parkering <ArrowRight size={16} /></Link></article><article className="rounded-2xl border border-dashed border-[#d8e2d6] bg-[#fafcf9] p-7 sm:p-9"><span className="grid size-12 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Info size={22} /></span><h2 className="mt-5 text-2xl font-bold text-[#173a2d]">Tilleggstjenester</h2><p className="mt-3 text-sm leading-6 text-[#708078]">Bilpleie, lading og andre tjenester vises først når Park Gardemoen Fly har bekreftet at tilbudet er tilgjengelig.</p></article></div>}

          {isContact && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><InfoCard icon={<MapPin size={19} />} title="Adresse" text={business.address ?? 'Adresse er ikke publisert ennå.'} /><InfoCard icon={<Info size={19} />} title="Telefon og e-post" text={business.phone || business.email ? [business.phone, business.email].filter(Boolean).join(' · ') : 'Kontaktinformasjon er ikke publisert ennå.'} /><InfoCard icon={<CalendarDays size={19} />} title="Bestillingsflyt" text="Du kan utforske forhåndsvisningen på nettsiden. Ingen reservasjon blir sendt." /></div>}

          {isTerms && <div className="mx-auto max-w-3xl rounded-2xl border border-[#e4eae3] bg-[#fafbf9] p-6 sm:p-9"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Info size={20} /></span><h2 className="mt-5 text-xl font-bold text-[#173a2d]">Vilkår publiseres etter godkjenning</h2><p className="mt-3 text-sm leading-6 text-[#6b7a72]">Parkeringsvilkår og personverninformasjon er ikke lagt inn ennå. Denne forhåndsvisningen samler ikke inn eller lagrer opplysningene dine.</p></div>}

          {isNews && <div className="rounded-2xl border border-[#e4eae3] bg-[#fafbf9] p-6 sm:p-9"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Ingen oppdateringer publisert</p><h2 className="mt-3 text-2xl font-bold text-[#173a2d]">Nytt fra {business.name}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#6b7a72]">Aktuelt-seksjonen fylles når det finnes bekreftede nyheter. Vi viser ikke eksempelartikler som om de var ekte.</p></div>}

          {!isPrice && !isHow && !isFaq && !isContact && !isTerms && !isNews && !isServices && <div className="rounded-2xl border border-dashed border-[#d8e2d6] bg-[#fafcf9] p-7 sm:p-9"><h2 className="text-xl font-bold text-[#173a2d]">Informasjonen klargjøres</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#708078]">Detaljer for denne tjenesten publiseres når virksomhetens tilbud og vilkår er bekreftet. Inntil da viser vi ingen ubekreftede løfter eller priser.</p></div>}
        </div>
      </section>
    </>
  )
}

function InfoCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <article className="rounded-2xl border border-[#e4eae3] bg-white p-6"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]">{icon}</span><h2 className="mt-4 font-bold text-[#173a2d]">{title}</h2><p className="mt-2 text-sm leading-6 text-[#718078]">{text}</p></article>
}
