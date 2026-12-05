import { ArrowRight, Check, Droplets, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { carCareServices, vehicleServices, type ServiceInfo, type ServiceGroup } from '../data/services'
import { formatPrice } from '../data/pricing'
import { PageHero } from '../components/sections/PageHero'

interface ServicesPageProps {
  group?: ServiceGroup
}

export function ServicesPage({ group }: ServicesPageProps) {
  const items = group === 'car-care' ? carCareServices : group === 'vehicle-service' ? vehicleServices : [...carCareServices, ...vehicleServices]
  const title = group === 'car-care' ? 'Bilpleie mens du er på reise' : group === 'vehicle-service' ? 'Service på bilen' : 'Tjenester for bilen din'

  return (
    <>
      <PageHero title={title} description="Velg blant bilpleie og praktiske servicetjenester mens bilen står parkert. Prisene er oppgitt per tjeneste." actionLabel="Velg tjenester" />
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-8 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Droplets size={21} /></span><div><h2 className="text-xl font-bold text-[#173a2d]">{group === 'vehicle-service' ? 'Bilservice' : group === 'car-care' ? 'Bilpleie og vask' : 'Vask og bilpleie'}</h2><p className="mt-1 text-sm text-[#728178]">Beskrivelse og pris for hvert alternativ.</p></div></div>
          <div className="grid gap-4 lg:grid-cols-2">{items.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
          {group === undefined && <div className="mt-12"><div className="mb-6 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-[#eff6ef] text-[#168348]"><Wrench size={21} /></span><div><h2 className="text-xl font-bold text-[#173a2d]">Service og praktiske tillegg</h2><p className="mt-1 text-sm text-[#728178]">Velg tjenester som gjør bilen klar til hjemreisen.</p></div></div><div className="grid gap-4 lg:grid-cols-2">{vehicleServices.map((service) => <ServiceCard key={service.id} service={service} />)}</div></div>}
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#dce8d8] bg-[#f5f9f3] p-5 text-sm leading-6 text-[#5b7063]"><Check size={18} className="mt-0.5 shrink-0 text-[#168348]" /><p>Tjenestene kan velges i bestillingsoversikten. Ingen reservasjon sendes fra nettsiden. Pris for drivstoffylling er ikke oppgitt.</p></div>
        </div>
      </section>
    </>
  )
}

function ServiceCard({ service }: { service: ServiceInfo }) {
  return <article className="flex h-full flex-col rounded-2xl border border-[#e4eae3] bg-white p-6 transition hover:border-[#c8ddc7] hover:shadow-[0_16px_38px_-30px_rgba(16,43,39,.4)] sm:p-7">
    <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="max-w-[75%] text-lg font-bold leading-snug text-[#173a2d]">{service.title}</h3><span className="shrink-0 rounded-full bg-[#eef6ed] px-3 py-1.5 text-sm font-bold text-[#176f3e]">{service.priceNok === null ? 'Pris ikke oppgitt' : formatPrice(service.priceNok)}</span></div>
    <p className="mt-4 flex-1 text-sm leading-6 text-[#687970]">{service.description}</p>
    <Link to={`/bestill?service=${service.id}`} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#168348] transition hover:text-[#105b32]">Velg i bestilling <ArrowRight size={15} /></Link>
  </article>
}
