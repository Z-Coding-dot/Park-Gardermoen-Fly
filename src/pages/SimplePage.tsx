import { ArrowRight, CalendarDays, CircleParking, Info, MapPin } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { business } from '../config/business'
import { faqCategories } from '../data/faqs'
import { formatPrice, highSeasonNote, parkingPrices } from '../data/pricing'
import { PageHero } from '../components/sections/PageHero'

interface SimplePageProps { title: string }

const processSteps = [
  { number: '01', heading: 'Velg datoer', text: 'Oppgi avreise- og returdato for parkeringsperioden.' },
  { number: '02', heading: 'Legg inn opplysninger', text: 'Fyll ut kontaktinformasjon og registreringsnummer.' },
  { number: '03', heading: 'Se gjennom', text: 'Kontroller opplysningene samlet i bestillingsoversikten.' },
]

const cardClass = 'rounded-2xl border border-[#e4eae3] bg-white shadow-[0_12px_34px_-30px_rgba(16,43,39,.4)] transition duration-200 hover:-translate-y-0.5 hover:border-[#c8ddc7] hover:shadow-[0_20px_42px_-30px_rgba(16,43,39,.32)]'

export function SimplePage({ title }: SimplePageProps) {
  const { pathname } = useLocation()
  const isPrice = pathname === '/priser'
  const isHow = pathname === '/slik-fungerer-det'
  const isFaq = pathname === '/faq'
  const isContact = pathname === '/kontakt'
  const isTerms = pathname === '/vilkar'
  const isNews = pathname === '/aktuelt'

  let intro = 'Vi viser oppdatert informasjon her så snart virksomheten har bekreftet detaljene.'
  if (isPrice) intro = 'Velg parkeringsvarighet og se prisene for parkering og høysesong.'
  else if (isHow) intro = 'Se hvordan parkeringen fungerer, fra ankomst på Gardermoen til du får bilen tilbake.'
  else if (isFaq) intro = 'Svar på spørsmål om priser, parkering, tjenester og hjemkomst.'
  else if (isContact) intro = 'Kontaktinformasjon publiseres her når telefonnummer, e-post og adresse er bekreftet.'
  else if (isTerms) intro = 'Gjeldende parkeringsvilkår og personverninformasjon publiseres når de er godkjent.'
  else if (isNews) intro = `Her finner du nyheter og oppdateringer fra ${business.name}.`

  return (
    <>
      <PageHero title={title} description={intro} />
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          {isPrice && <>
            <SectionHeading icon={<CircleParking size={20} />} title="Pris etter parkeringsperiode" description="Prisene vises i norske kroner." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {parkingPrices.map((item) => <article key={item.days} className={`${cardClass} group relative overflow-hidden p-5 sm:p-6`}>
                <div className="absolute inset-x-0 top-0 h-1 bg-[#dcebd9] transition-colors group-hover:bg-[#168348]" />
                <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-[#66786e]">{item.days} {item.days === 1 ? 'dag' : 'dager'}</p><span className="rounded-full bg-[#eff6ef] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#168348]">Parkering</span></div>
                <p className="mt-5 text-2xl font-extrabold tracking-tight text-[#173a2d]">{formatPrice(item.priceNok)}</p>
                {item.highSeasonPriceNok !== null && <div className="mt-4 border-t border-[#edf0eb] pt-3"><p className="text-xs font-medium text-[#718078]">Høysesong</p><p className="mt-1 text-base font-bold text-[#365348]">{formatPrice(item.highSeasonPriceNok)}</p></div>}
              </article>)}
            </div>
            <p className="mt-5 flex items-start gap-2 rounded-xl bg-[#f5f8f3] p-4 text-sm leading-6 text-[#687970]"><Info size={17} className="mt-0.5 shrink-0 text-[#168348]" />{highSeasonNote}</p>
          </>}

          {isHow && <div className="grid gap-5 md:grid-cols-3">
            {processSteps.map((step) => <article key={step.number} className={`${cardClass} group relative overflow-hidden p-6 sm:p-8`}>
              <span className="absolute right-5 top-5 text-5xl font-extrabold tracking-tighter text-[#f0f5ef] transition group-hover:text-[#e4f1e3]">{step.number}</span>
              <span className="relative grid size-11 place-items-center rounded-full bg-[#eaf4e9] text-sm font-extrabold text-[#168348]">{step.number}</span>
              <h2 className="relative mt-8 text-xl font-bold text-[#173a2d]">{step.heading}</h2>
              <p className="relative mt-3 text-sm leading-6 text-[#6b7a72]">{step.text}</p>
            </article>)}
          </div>}

          {isFaq && <div className="mx-auto max-w-4xl space-y-9">
            {faqCategories.map((category) => <section key={category.id}>
              <h2 className="mb-4 text-xl font-bold text-[#173a2d]">{category.title}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {category.items.map(({ question, answer }) => <details key={question} className={`${cardClass} group p-5 open:border-[#c8ddc7] open:bg-[#fbfdf9] sm:p-6`}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-bold leading-6 text-[#244335] marker:hidden">{question}<span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#eff6ef] text-lg font-normal text-[#168348] transition group-open:rotate-45">+</span></summary>
                  <p className="mt-3 border-t border-[#e9eee6] pt-3 text-sm leading-6 text-[#687970]">{answer}</p>
                </details>)}
              </div>
            </section>)}
          </div>}

          {isContact && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={<MapPin size={19} />} title="Adresse" text={business.address ?? 'Adresse er ikke publisert ennå.'} />
            <InfoCard icon={<Info size={19} />} title="Telefon og e-post" text={business.phone || business.email ? [business.phone, business.email].filter(Boolean).join(' · ') : 'Kontaktinformasjon er ikke publisert ennå.'} />
            <InfoCard icon={<CalendarDays size={19} />} title="Bestillingsflyt" text="Gå gjennom opplysningene på nettsiden. Ingen reservasjon blir sendt." />
          </div>}

          {isTerms && <div className={`${cardClass} mx-auto max-w-3xl p-6 sm:p-9`}>
            <span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Info size={20} /></span>
            <h2 className="mt-5 text-xl font-bold text-[#173a2d]">Vilkår publiseres etter godkjenning</h2>
            <p className="mt-3 text-sm leading-6 text-[#6b7a72]">Parkeringsvilkår og personverninformasjon er ikke lagt inn ennå. Nettsiden sender ikke eller lagrer opplysningene dine.</p>
          </div>}

          {isNews && <div className={`${cardClass} mx-auto max-w-3xl p-6 sm:p-9`}>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Ingen oppdateringer publisert</p>
            <h2 className="mt-3 text-2xl font-bold text-[#173a2d]">Nytt fra {business.name}</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#6b7a72]">Aktuelt-seksjonen fylles når det finnes bekreftede nyheter. Vi viser ikke eksempelartikler som om de var ekte.</p>
          </div>}

          {!isPrice && !isHow && !isFaq && !isContact && !isTerms && !isNews && <div className={`${cardClass} mx-auto max-w-3xl p-7 sm:p-9`}>
            <h2 className="text-xl font-bold text-[#173a2d]">Informasjonen klargjøres</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#708078]">Detaljer for denne tjenesten publiseres når virksomhetens tilbud og vilkår er bekreftet. Inntil da viser vi ingen ubekreftede løfter eller priser.</p>
            <Link to="/tjenester" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#168348] hover:text-[#105b32]">Se tilgjengelige tjenester <ArrowRight size={16} /></Link>
          </div>}
        </div>
      </section>
    </>
  )
}

function SectionHeading({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return <div className="mb-7 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]">{icon}</span><div><h2 className="text-xl font-bold text-[#173a2d]">{title}</h2><p className="mt-1 text-sm text-[#728178]">{description}</p></div></div>
}

function InfoCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <article className={`${cardClass} p-6`}><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]">{icon}</span><h2 className="mt-4 font-bold text-[#173a2d]">{title}</h2><p className="mt-2 text-sm leading-6 text-[#718078]">{text}</p></article>
}
