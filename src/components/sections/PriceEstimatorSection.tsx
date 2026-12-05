import { useState } from 'react'
import { Link } from 'react-router-dom'
import { parkingPrices, formatPrice } from '../../data/pricing'

export function PriceEstimatorSection() {
  const [days, setDays] = useState(5)
  const price = parkingPrices.find((item) => item.days === days)?.priceNok ?? null

  return (
    <section className="bg-brand-navy py-20 text-white">
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="text-sm font-bold uppercase tracking-widest text-brand-green">Prisoversikt</div>
        <h2 className="mt-2 font-heading text-4xl tracking-tight">Velg parkeringstid</h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {parkingPrices.map((item) => (
            <button
              key={item.days}
              type="button"
              className={`rounded-md border px-4 py-3 ${days === item.days ? 'border-brand-green bg-brand-green' : 'border-white/30 bg-transparent'}`}
              onClick={() => setDays(item.days)}
            >
              {item.days} dager
            </button>
          ))}
        </div>
        <div className="mt-6 text-3xl font-bold">{formatPrice(price)}</div>
        <Link className="mt-6 inline-flex min-h-12 items-center rounded-md bg-brand-green px-5 font-bold" to="/priser">Se prisinformasjon</Link>
      </div>
    </section>
  )
}
