import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleParking, Info } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import type { BookingData } from '../types/booking'

const stepTitles = ['Reiseperiode', 'Kontakt og bil', 'Bilpleie', 'Tillegg', 'Oppsummering', 'Ferdig']
const inputClass = 'mt-2 h-12 w-full rounded-lg border border-[#dce4dd] bg-white px-3.5 text-sm text-[#173a2d] outline-none transition placeholder:text-[#9aa69f] focus:border-[#178347] focus:ring-4 focus:ring-[#178347]/10'

const makeInitialData = (departureDate: string, returnDate: string): BookingData => ({
  period: { departureDate, departureTime: '12:00', returnDate, returnTime: '12:00', returnDateUnknown: false, returnFlightNumber: '', checkedBaggage: 'no' },
  customer: { firstName: '', lastName: '', email: '', phone: '', companyCode: '', carType: '', carBrand: '', carModel: '', registrationNumber: '' },
  carCareIds: [], extraServiceIds: [], termsAccepted: false, privacyAccepted: false, additionalInformation: '',
})

export function BookingPage() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<BookingData>(() => makeInitialData(searchParams.get('departure') ?? '', searchParams.get('return') ?? ''))
  const [error, setError] = useState('')
  const [reference] = useState(() => `PGF-${Math.floor(100000 + Math.random() * 900000)}`)

  const updatePeriod = (field: keyof BookingData['period'], value: string | boolean) => setData((current) => ({ ...current, period: { ...current.period, [field]: value } }))
  const updateCustomer = (field: keyof BookingData['customer'], value: string) => setData((current) => ({ ...current, customer: { ...current.customer, [field]: value } }))

  const next = () => {
    if (step === 0) {
      if (!data.period.departureDate) return setError('Velg dato for avreise før du går videre.')
      if (!data.period.returnDateUnknown && !data.period.returnDate) return setError('Velg dato for retur, eller marker at datoen er ukjent.')
      if (!data.period.returnDateUnknown && data.period.returnDate < data.period.departureDate) return setError('Returdatoen kan ikke være før avreisedatoen.')
    }
    if (step === 1) {
      const { firstName, lastName, email, phone, registrationNumber } = data.customer
      if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !registrationNumber.trim()) return setError('Fyll inn navn, e-post, telefon og registreringsnummer.')
      if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Skriv inn en gyldig e-postadresse.')
    }
    if (step === 4 && !data.termsAccepted) return setError('Du må godta vilkårene for å se forhåndsvisningen.')
    setError('')
    setStep((current) => Math.min(current + 1, 5))
  }

  const back = () => {
    setError('')
    setStep((current) => Math.max(current - 1, 0))
  }

  const field = (name: keyof BookingData['customer'], label: string, type = 'text', required = true) => (
    <label key={name} className="block text-sm font-semibold text-[#40594d]">
      {label}{required && <span className="ml-1 text-[#168348]">*</span>}
      <input className={inputClass} type={type} autoComplete={name === 'firstName' ? 'given-name' : name === 'lastName' ? 'family-name' : name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'off'} required={required} value={data.customer[name]} onChange={(event) => updateCustomer(name, event.target.value)} />
    </label>
  )

  return (
    <section className="min-h-[75vh] bg-[#f4f6f2] px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><Link to="/" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#557064] hover:text-[#168348]"><ArrowLeft size={16} /> Til forsiden</Link><p className="text-xs font-bold uppercase tracking-[.16em] text-[#168348]">Parkering ved Gardermoen</p><h1 className="mt-2 text-3xl font-extrabold tracking-[-.04em] text-[#102b27] sm:text-4xl">Planlegg parkeringen</h1></div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#65756e]"><Info size={15} className="text-[#168348]" /> Forhåndsvisning – ingen reservasjon sendes</div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[250px_1fr] lg:gap-8">
          <aside className="rounded-2xl border border-[#e2e9e1] bg-white p-4 sm:p-5" aria-label="Bestillingsfremdrift">
            <div className="mb-3 hidden text-xs font-bold uppercase tracking-[.12em] text-[#87958d] lg:block">Bestillingssteg</div>
            <ol className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {stepTitles.map((title, index) => <li key={title} aria-current={index === step ? 'step' : undefined} className={`flex min-w-max items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm lg:min-w-0 ${index === step ? 'bg-[#eef6ed] text-[#157641]' : index < step ? 'text-[#527060]' : 'text-[#99a49e]'}`}>
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs ${index < step ? 'bg-[#d9eddb] text-[#157641]' : index === step ? 'bg-[#178347] text-white' : 'bg-[#f0f2ef] text-[#8b9790]'}`}>{index < step ? <Check size={14} /> : index + 1}</span><span>{title}</span>
              </li>)}
            </ol>
          </aside>

          <div className="min-w-0 rounded-2xl border border-[#e2e9e1] bg-white p-5 shadow-[0_20px_50px_-40px_rgba(15,45,34,.35)] sm:p-8 lg:p-10">
            {step === 0 && <>
              <div className="mb-7"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Steg 1 av 6</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#15382b] sm:text-3xl">Når skal du reise?</h2><p className="mt-2 text-sm leading-6 text-[#708078]">Velg datoer og tidspunkter for parkeringen.</p></div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-[#40594d]">Dato for avreise *<input className={inputClass} type="date" value={data.period.departureDate} onChange={(event) => updatePeriod('departureDate', event.target.value)} /></label>
                <label className="text-sm font-semibold text-[#40594d]">Tidspunkt for avlevering<input className={inputClass} type="time" value={data.period.departureTime} onChange={(event) => updatePeriod('departureTime', event.target.value)} /></label>
                <label className="text-sm font-semibold text-[#40594d]">Dato for retur *<input className={inputClass} type="date" min={data.period.departureDate} disabled={data.period.returnDateUnknown} value={data.period.returnDate} onChange={(event) => updatePeriod('returnDate', event.target.value)} /></label>
                <label className="text-sm font-semibold text-[#40594d]">Forventet landingstid<input className={inputClass} type="time" value={data.period.returnTime} onChange={(event) => updatePeriod('returnTime', event.target.value)} /></label>
                <label className="text-sm font-semibold text-[#40594d] sm:col-span-2">Returflightnummer <span className="font-normal text-[#89968f]">(valgfritt)</span><input className={inputClass} value={data.period.returnFlightNumber} onChange={(event) => updatePeriod('returnFlightNumber', event.target.value)} /></label>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e4eae3] bg-[#fbfcfa] p-4 text-sm font-medium text-[#40594d] sm:col-span-2"><input type="checkbox" checked={data.period.returnDateUnknown} onChange={(event) => updatePeriod('returnDateUnknown', event.target.checked)} className="size-4 accent-[#168348]" /> Jeg vet ikke returdatoen ennå</label>
              </div>
            </>}

            {step === 1 && <>
              <div className="mb-7"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Steg 2 av 6</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#15382b] sm:text-3xl">Kontakt og bilopplysninger</h2><p className="mt-2 text-sm leading-6 text-[#708078]">Feltene brukes bare i denne forhåndsvisningen.</p></div>
              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {field('firstName', 'Fornavn')}{field('lastName', 'Etternavn')}{field('email', 'E-postadresse', 'email')}{field('phone', 'Mobilnummer', 'tel')}{field('companyCode', 'Firmakode', 'text', false)}{field('carType', 'Biltype', 'text', false)}{field('carBrand', 'Bilmerke', 'text', false)}{field('carModel', 'Bilmodell', 'text', false)}{field('registrationNumber', 'Registreringsnummer')}
              </div>
            </>}

            {step === 2 && <EmptyServiceStep step="3" title="Bilpleie" description="Legg til bilpleie mens du er på reise." />}
            {step === 3 && <EmptyServiceStep step="4" title="Andre tilleggstjenester" description="Se eventuelle tillegg som kan bestilles sammen med parkeringen." />}

            {step === 4 && <>
              <div className="mb-7"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Steg 5 av 6</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#15382b] sm:text-3xl">Se over opplysningene</h2><p className="mt-2 text-sm leading-6 text-[#708078]">Kontroller at alt er riktig før du åpner forhåndsvisningen.</p></div>
              <div className="divide-y divide-[#e8ede7] rounded-xl border border-[#e8ede7] px-4 sm:px-6">
                <SummaryRow label="Avreise" value={`${data.period.departureDate || 'Ikke valgt'} kl. ${data.period.departureTime}`} />
                <SummaryRow label="Retur" value={data.period.returnDateUnknown ? 'Dato ikke fastsatt' : `${data.period.returnDate || 'Ikke valgt'} kl. ${data.period.returnTime}`} />
                <SummaryRow label="Bestiller" value={`${data.customer.firstName} ${data.customer.lastName}`.trim() || 'Ikke oppgitt'} />
                <SummaryRow label="E-post" value={data.customer.email || 'Ikke oppgitt'} />
                <SummaryRow label="Bil" value={[data.customer.carBrand, data.customer.carModel, data.customer.registrationNumber].filter(Boolean).join(' ') || 'Ikke oppgitt'} />
              </div>
              <label className="mt-6 block text-sm font-semibold text-[#40594d]">Tilleggsinformasjon <span className="font-normal text-[#89968f]">(valgfritt)</span><textarea className={`${inputClass} h-28 resize-y py-3`} value={data.additionalInformation} onChange={(event) => setData((current) => ({ ...current, additionalInformation: event.target.value }))} /></label>
              <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#53685c]"><input type="checkbox" checked={data.termsAccepted} onChange={(event) => setData((current) => ({ ...current, termsAccepted: event.target.checked }))} className="mt-1 size-4 shrink-0 accent-[#168348]" /><span>Jeg har lest og godtar vilkårene. <span className="text-[#168348]">*</span></span></label>
              <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#53685c]"><input type="checkbox" checked={data.privacyAccepted} onChange={(event) => setData((current) => ({ ...current, privacyAccepted: event.target.checked }))} className="mt-1 size-4 shrink-0 accent-[#168348]" /><span>Jeg har lest personverninformasjonen.</span></label>
            </>}

            {step === 5 && <div className="mx-auto max-w-xl py-6 text-center sm:py-10"><span className="mx-auto grid size-16 place-items-center rounded-full bg-[#e7f4e8] text-[#168348]"><Check size={30} /></span><p className="mt-6 text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Steg 6 av 6</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#15382b]">Forhåndsvisningen er klar</h2><p className="mt-3 text-sm leading-6 text-[#708078]">Dette er en lokal forhåndsvisning. Ingen reservasjon er sendt eller lagret.</p><div className="mt-7 rounded-2xl bg-[#f5f7f3] p-5 text-left sm:p-6"><div className="flex items-center gap-3"><CircleParking className="text-[#168348]" /><span className="text-xs font-bold uppercase tracking-wide text-[#718078]">Referanse</span></div><p className="mt-2 text-2xl font-extrabold text-[#15382b]">{reference}</p><p className="mt-4 text-sm leading-6 text-[#617269]">{data.customer.firstName} {data.customer.lastName} · {data.customer.registrationNumber || 'Bil ikke oppgitt'}</p><p className="mt-1 text-sm text-[#617269]">{data.period.departureDate || 'Avreise ikke valgt'} → {data.period.returnDateUnknown ? 'Returdato ikke fastsatt' : data.period.returnDate || 'Retur ikke valgt'}</p></div><Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#138347] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0f6f3b]">Til forsiden <ArrowRight size={16} /></Link></div>}

            {error && <p role="alert" className="mt-6 rounded-lg border border-[#f0c7be] bg-[#fff6f3] px-4 py-3 text-sm font-medium text-[#a13f2b]">{error}</p>}
            {step < 5 && <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#e8ede7] pt-5 sm:flex-row sm:items-center sm:justify-between"><button type="button" onClick={back} disabled={step === 0} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#dce4dd] px-5 text-sm font-bold text-[#365348] transition hover:bg-[#f7f9f6] disabled:cursor-not-allowed disabled:opacity-40"><ArrowLeft size={16} /> Tilbake</button><button type="button" onClick={next} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#138347] px-6 text-sm font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/20">{step === 4 ? 'Vis forhåndsvisning' : 'Fortsett'} <ArrowRight size={16} /></button></div>}
          </div>
        </div>
      </div>
    </section>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5"><span className="text-sm text-[#7a8981]">{label}</span><strong className="break-words text-sm font-semibold text-[#263f33] sm:text-right">{value}</strong></div>
}

function EmptyServiceStep({ step, title, description }: { step: string; title: string; description: string }) {
  return <div className="py-4"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#168348]">Steg {step} av 6</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#15382b] sm:text-3xl">{title}</h2><p className="mt-2 text-sm leading-6 text-[#708078]">{description}</p><div className="mt-7 rounded-xl border border-dashed border-[#dce5da] bg-[#fafcf9] p-6 sm:p-8"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Info size={20} /></span><p className="mt-4 text-sm font-bold text-[#395548]">Ingen tjenester er tilgjengelige ennå</p><p className="mt-2 max-w-lg text-sm leading-6 text-[#78867e]">Tilbudet er ikke bekreftet, så ingen tillegg vises eller legges til i forhåndsvisningen.</p></div></div>
}
