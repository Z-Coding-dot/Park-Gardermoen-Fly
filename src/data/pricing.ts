export interface ParkingPrice {
  days: number;
  priceNok: number | null;
  highSeasonPriceNok: number | null;
}

export const parkingPrices: ParkingPrice[] = [
  { days: 1, priceNok: 710, highSeasonPriceNok: 781 },
  { days: 5, priceNok: null, highSeasonPriceNok: null },
  { days: 10, priceNok: null, highSeasonPriceNok: null },
  { days: 15, priceNok: null, highSeasonPriceNok: null },
  { days: 20, priceNok: null, highSeasonPriceNok: null },
  { days: 25, priceNok: null, highSeasonPriceNok: null },
  { days: 30, priceNok: null, highSeasonPriceNok: null },
]

export const highSeasonNote = 'Høysesongpriser gjelder i perioder med stor pågang, som vinter-, høst-, påske- og sommerferie.'

export const formatPrice = (priceNok: number | null): string =>
  priceNok === null ? 'Kontakt oss for pris' : `${new Intl.NumberFormat('nb-NO').format(priceNok)} kr`
