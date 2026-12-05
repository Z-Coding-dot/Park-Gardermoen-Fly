import { useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, CalendarDays, CarFront, Check, Clock3, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { business } from '../config/business'
import { faqCategories } from '../data/faqs'
import { reviews } from '../data/reviews'
import { formatPrice, highSeasonNote, parkingPrices } from '../data/pricing'

const steps = [
  { number: '01', title: 'Du ankommer Gardermoen', text: 'Møt opp før avreise. Nøyaktig innleveringspunkt og veibeskrivelse publiseres sammen med bekreftet lokasjonsinformasjon.' },
  { number: '02', title: 'Vi tilbyr lading og service', text: 'Bestill elbillading og tilgjengelige servicetilbud sammen med parkeringen. Valg og priser vises når de er bekreftet.' },
  { number: '03', title: 'Vi kjører bilen opp til deg ved utsjekk', text: 'Når du er tilbake, blir bilen kjørt opp til deg ved utsjekk.' },
]

const faqs = faqCategories.flatMap((category) => category.items)
const locationQuery = business.address ?? 'Oslo lufthavn Gardermoen'
const mapSource = business.mapEmbedUrl ?? `https://maps.google.com/maps?q=${encodeURIComponent(locationQuery)}&output=embed`

export function HomePage() {
  const [departure, setDeparture] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [days, setDays] = useState(5)
  const navigate = useNavigate()
  const selectedDuration = parkingPrices.find((item) => item.days === days)
  const selectedPrice = selectedDuration?.priceNok ?? null

  const startBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (departure) params.set('departure', departure)
    if (returnDate) params.set('return', returnDate)
    navigate(`/bestill${params.size ? `?${params.toString()}` : ''}`)
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f2f5ef]">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:min-h-[660px] lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-10 lg:py-16">
          <div className="relative z-10 max-w-[620px]">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce5d8] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-[#17723d]">
              <span className="size-2 rounded-full bg-[#20a65a]" /> Parkering ved Gardermoen
            </div>
            <h1 className="max-w-[620px] text-5xl font-extrabold leading-[1.02] tracking-[-.055em] text-[#102b27] sm:text-6xl lg:text-[76px]">
              Reisen starter med en enklere parkering.
            </h1>
            <p className="mt-6 max-w-[530px] text-base leading-7 text-[#52645e] sm:text-lg sm:leading-8">
              Planlegg parkeringen ved Oslo lufthavn Gardermoen. Velg reiseperioden, legg inn bilopplysningene og få oversikt før du går videre.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[#28423a]">
              <span className="inline-flex items-center gap-2"><Check size={17} className="text-[#188347]" /> Velg reisedatoer</span>
              <span className="inline-flex items-center gap-2"><Check size={17} className="text-[#188347]" /> Se alt samlet</span>
            </div>
            <form onSubmit={startBooking} className="mt-9 grid gap-3 rounded-2xl border border-[#e4e9e2] bg-white p-4 shadow-[0_20px_50px_-30px_rgba(21,52,39,.35)] sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:gap-4 sm:p-5">
              <label className="flex min-w-0 flex-col gap-2 text-xs font-bold tracking-wide text-[#52645e]" htmlFor="hero-departure">
                <span className="inline-flex items-center gap-2"><CalendarDays size={16} className="text-[#188347]" /> AVREISE</span>
                <input id="hero-departure" type="date" value={departure} onChange={(event) => setDeparture(event.target.value)} className="h-12 w-full rounded-lg border border-[#dce4dd] bg-[#fbfcfa] px-3 text-sm font-medium text-[#18352b] outline-none transition focus:border-[#178347] focus:ring-4 focus:ring-[#178347]/10" />
              </label>
              <label className="flex min-w-0 flex-col gap-2 text-xs font-bold tracking-wide text-[#52645e]" htmlFor="hero-return">
                <span className="inline-flex items-center gap-2"><CalendarDays size={16} className="text-[#188347]" /> RETUR</span>
                <input id="hero-return" type="date" min={departure || undefined} value={returnDate} onChange={(event) => setReturnDate(event.target.value)} className="h-12 w-full rounded-lg border border-[#dce4dd] bg-[#fbfcfa] px-3 text-sm font-medium text-[#18352b] outline-none transition focus:border-[#178347] focus:ring-4 focus:ring-[#178347]/10" />
              </label>
              <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#138347] px-5 text-sm font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/25 sm:px-6">
                Finn parkering <ArrowRight size={17} />
              </button>
            </form>
            <p className="mt-3 px-1 text-xs leading-5 text-[#6a7973]">Forhåndsvisning: skjemaet sender ingen reservasjon.</p>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-[28px] sm:min-h-[420px] lg:min-h-[530px]">
            <img src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1500&q=88" alt="Biler parkert på et ryddig parkeringsområde" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102b27]/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-white/80"><MapPin size={15} /> Gardermoen</div>
                <p className="max-w-[340px] text-2xl font-bold leading-tight sm:text-3xl">God oversikt før du setter kursen mot flyplassen.</p>
              </div>
              <a href="#slik-fungerer-det" aria-label="Se hvordan bestillingen fungerer" className="hidden size-12 shrink-0 items-center justify-center rounded-full bg-white text-[#14352b] transition hover:-translate-y-1 sm:flex"><ArrowDown size={20} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e9ede7] bg-white">
        <div className="mx-auto grid max-w-[1240px] gap-0 px-5 py-5 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            { Icon: CalendarDays, title: 'Velg reiseperioden', text: 'Datoene dine starter planleggingen.' },
            { Icon: CarFront, title: 'Legg inn bilen', text: 'Samle bil- og kontaktopplysninger.' },
            { Icon: ShieldCheck, title: 'Se gjennom detaljene', text: 'Få en tydelig oversikt før neste steg.' },
          ].map(({ Icon, title, text }, index) => (
            <div key={title} className={`flex items-center gap-4 py-4 sm:px-6 ${index > 0 ? 'sm:border-l sm:border-[#e9ede7]' : ''}`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#eff6ef] text-[#168348]"><Icon size={21} /></span>
              <div><h2 className="text-sm font-bold text-[#18352b]">{title}</h2><p className="mt-1 text-sm text-[#718079]">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="slik-fungerer-det" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-12 grid gap-5 md:grid-cols-[1fr_.7fr] md:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Fra avreise til hjemkomst</p><h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-[-.045em] text-[#102b27] sm:text-5xl">Slik fungerer det.</h2></div>
            <p className="max-w-lg text-base leading-7 text-[#63736c] md:justify-self-end">En praktisk parkeringsopplevelse med lading og service underveis, og bilen klar når du er tilbake.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => <article key={step.number} className="group rounded-2xl border border-[#e5ebe4] bg-[#fafbf9] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#b7d5bf] hover:bg-white hover:shadow-[0_18px_40px_-28px_rgba(16,43,39,.35)] sm:p-8">
              <span className="font-mono text-sm font-bold tracking-widest text-[#178347]">{step.number}</span>
              <h3 className="mt-8 text-xl font-bold tracking-tight text-[#16372c]">{step.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#65756e]">{step.text}</p>
            </article>)}
          </div>
          <div className="mt-8 rounded-2xl bg-[#f0f5ef] px-6 py-5 text-sm leading-6 text-[#53645b] sm:px-8">
            <span className="font-bold text-[#173a2d]">Om forhåndsvisningen:</span> Nettsiden viser hvordan bestillingsflyten kan fungere. Ingen reservasjon sendes, og opplysninger lagres ikke.
          </div>
        </div>
      </section>

      <section className="bg-[#f2f5ef] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Parkering ved Gardermoen</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-[-.045em] text-[#102b27] sm:text-5xl">Finn informasjonen du trenger før avreise.</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#63736c]">Se over parkeringsperioden, få oversikt over tilgjengelig informasjon og gå videre når du er klar.</p>
            <Link to="/bestill" className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#138347] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/25">Start planleggingen <ArrowRight size={17} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl bg-white p-6 sm:col-span-2 sm:p-8">
              <div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Clock3 size={21} /></span><div><h3 className="text-lg font-bold text-[#173a2d]">Velg parkeringsperioden</h3><p className="mt-2 max-w-xl text-sm leading-6 text-[#687970]">Start med datoene for avreise og retur. Du kan gå gjennom opplysningene samlet før du avslutter forhåndsvisningen.</p></div></div>
            </article>
            <article className="rounded-2xl bg-[#173a2d] p-6 text-white sm:p-7"><CalendarDays size={22} className="text-[#91d4a7]" /><h3 className="mt-5 text-lg font-bold">Tydelige datoer</h3><p className="mt-2 text-sm leading-6 text-white/70">Returdatoen kan ikke settes før avreisedatoen.</p></article>
            <article className="rounded-2xl bg-white p-6 sm:p-7"><CarFront size={22} className="text-[#168348]" /><h3 className="mt-5 text-lg font-bold text-[#173a2d]">Bilopplysninger samlet</h3><p className="mt-2 text-sm leading-6 text-[#687970]">Se bil- og kontaktfeltene i samme oversiktlige flyt.</p></article>
          </div>
        </div>
      </section>

      <section className="bg-[#16372c] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#99d3a9]">Prisoversikt</p><h2 className="mt-3 text-4xl font-extrabold tracking-[-.045em] sm:text-5xl">Hva koster det?</h2><p className="mt-5 max-w-md leading-7 text-white/70">Velg parkeringsvarighet for å se tilgjengelig pris.</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-5 sm:p-7">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Velg parkeringsvarighet">
              {parkingPrices.map((item) => <button key={item.days} type="button" onClick={() => setDays(item.days)} aria-pressed={days === item.days} className={`rounded-lg px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#a4dbb1] ${days === item.days ? 'bg-[#9bd7a9] text-[#143526]' : 'border border-white/15 bg-transparent text-white/80 hover:bg-white/10'}`}>{item.days} {item.days === 1 ? 'dag' : 'd'}</button>)}
            </div>
            <div className="mt-8 border-t border-white/15 pt-6 sm:flex sm:items-end sm:justify-between">
              <div><p className="text-sm text-white/60">Pris for {days} {days === 1 ? 'dag' : 'dager'}</p><p className="mt-2 text-3xl font-extrabold tracking-tight">{formatPrice(selectedPrice)}</p>{selectedDuration?.highSeasonPriceNok !== null && selectedDuration?.highSeasonPriceNok !== undefined && <p className="mt-2 text-sm text-white/75">Høysesong: <strong>{formatPrice(selectedDuration.highSeasonPriceNok)}</strong></p>}</div>
              <Link to="/priser" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#a7ddb3] transition hover:text-white sm:mt-0">Se fullstendig pristabell her <ArrowRight size={16} /></Link>
            </div>
            <p className="mt-5 text-xs leading-5 text-white/60">{highSeasonNote} Pris for andre perioder publiseres når den er bekreftet.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f2f5ef] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Finn fram</p><h2 className="mt-3 text-4xl font-extrabold tracking-[-.045em] text-[#102b27] sm:text-5xl">Her finner du parkeringen.</h2><p className="mt-5 max-w-sm leading-7 text-[#63736c]">Kartet viser området ved Gardermoen. Nøyaktig parkeringspunkt og veibeskrivelse legges inn når lokasjonen er bekreftet.</p><div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#365348]"><MapPin size={17} className="text-[#168348]" />{business.address ?? 'Oslo lufthavn Gardermoen'}</div></div>
          <div className="relative h-[320px] overflow-hidden rounded-2xl border border-[#dce5d8] bg-[#e8eee6] sm:h-[400px]"><iframe title="Kart over området ved Oslo lufthavn Gardermoen" src={mapSource} className="size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={`https://maps.google.com/?q=${encodeURIComponent(locationQuery)}`} target="_blank" rel="noreferrer" className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-xs font-bold text-[#183a2d] shadow-lg transition hover:bg-[#f5f8f3]">Åpne kart <ArrowRight size={15} /></a></div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-9"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Kundeopplevelser</p><h2 className="mt-3 text-4xl font-extrabold tracking-[-.045em] text-[#102b27] sm:text-5xl">Erfaringer med Park Gardemoen Fly.</h2></div>
          {reviews.length > 0 ? <div className="grid gap-4 md:grid-cols-3">{reviews.map((review) => <article key={review.author} className="rounded-2xl border border-[#e4eae3] bg-[#fafbf9] p-6"><MessageCircle size={19} className="text-[#168348]" aria-hidden="true" /><p className="mt-4 text-sm leading-6 text-[#52665a]">“{review.quote}”</p><p className="mt-5 text-sm font-bold text-[#173a2d]">{review.author}</p></article>)}</div> : <div className="rounded-2xl border border-dashed border-[#d8e2d6] bg-[#fafcf9] p-7 sm:p-9"><MessageCircle size={20} className="text-[#168348]" aria-hidden="true" /><p className="mt-4 text-base font-bold text-[#173a2d]">Verifiserte kundeomtaler kommer her.</p><p className="mt-2 max-w-xl text-sm leading-6 text-[#708078]">Vi viser ikke oppdiktede vurderinger eller anmeldelser fra andre selskaper.</p></div>}
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Spørsmål og svar</p><h2 className="mt-3 text-4xl font-extrabold tracking-[-.045em] text-[#102b27] sm:text-5xl">Før du går videre.</h2><p className="mt-5 max-w-sm leading-7 text-[#63736c]">Praktisk informasjon om denne nettsidens bestillingsforhåndsvisning.</p><Link to="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#168348] hover:text-[#105b32]">Alle spørsmål <ArrowRight size={16} /></Link></div>
          <div className="divide-y divide-[#e7ece6] border-y border-[#e7ece6]">
            {faqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-bold text-[#173a2d] marker:hidden">{faq.question}<span className="text-xl font-normal text-[#168348] transition group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-3 pr-8 text-sm leading-6 text-[#687970]">{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 rounded-[24px] bg-[#eaf3e9] p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:p-12">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Neste steg</p><h2 className="mt-2 text-3xl font-extrabold tracking-[-.04em] text-[#102b27] sm:text-4xl">Klar til å planlegge parkeringen?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#5c6f64]">Legg inn reisedatoene og se gjennom opplysningene i bestillingsforhåndsvisningen.</p></div>
          <Link to="/bestill" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-[#138347] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/25">Bestill parkering <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  )
}
