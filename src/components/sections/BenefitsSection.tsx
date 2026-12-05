import { CalendarDays, CarFront, ShieldCheck } from 'lucide-react'

const benefits = [
  { icon: CalendarDays, title: 'Enkel bestilling', text: 'Velg reisetid og registrer bilens opplysninger i en tydelig flyt.' },
  { icon: CarFront, title: 'Parkering ved Gardermoen', text: 'Praktisk flyplassparkering når tjenesteopplysningene er bekreftet.' },
  { icon: ShieldCheck, title: 'Oversikt fra start', text: 'Se bestillingen samlet før du fullfører forhåndsvisningen.' },
]

export function BenefitsSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="mb-8">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-green">Trygg reise start</div>
          <h2 className="mt-2 font-heading text-4xl tracking-tight text-brand-navy">Planlegg parkeringen før avreise</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-lg border border-brand-border bg-white p-6">
              <Icon className="text-brand-green" />
              <h3 className="mt-3 text-lg font-bold text-brand-navy">{title}</h3>
              <p className="mt-2 leading-relaxed text-brand-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
