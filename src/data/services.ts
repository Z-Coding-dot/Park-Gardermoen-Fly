export type ServiceGroup = 'car-care' | 'vehicle-service'

export interface ServiceInfo {
  id: string
  title: string
  description: string
  priceNok: number | null
  group: ServiceGroup
}

export const services: ServiceInfo[] = [
  {
    id: 'exterior-wash',
    title: 'Utvendig vask',
    description: 'Grundig utvendig vask med avfetting og fjerning av asfaltrester. Felgene rengjøres nøye, og bilen håndvaskes skånsomt med rensesjampo med voks for økt glans og beskyttelse av lakken. Dørkarmer vaskes, og dekkgummien behandles for et friskere og mer velstelt utseende.',
    priceNok: 699,
    group: 'car-care',
  },
  {
    id: 'super-wash',
    title: 'Innvendig og utvendig supervask',
    description: 'Grundig avfetting, utvendig håndvask, felgrens og fjerning av asfaltrester. Kupeen støvsuges (bagasjerom er ikke inkludert på elbiler), dørkarmer og gummimatter rengjøres, og interiøret vaskes nøye. Vinduer vaskes innvendig og utvendig. Dekkene behandles til slutt.',
    priceNok: 1499,
    group: 'car-care',
  },
  {
    id: 'exterior-polish',
    title: 'Utvendig polering',
    description: 'Grundig utvendig håndvask med avfetting og kantrens, etterfulgt av polering for økt glans. Dekkgummien behandles for et fornyet og velstelt utseende.',
    priceNok: 2599,
    group: 'car-care',
  },
  {
    id: 'interior-super-wash',
    title: 'Interiør supervask',
    description: 'Grundig støvsuging av kupeen (bagasjerom er ikke inkludert på elbiler), innvendig vask, vindusvask og rengjøring av gummimatter.',
    priceNok: 849,
    group: 'car-care',
  },
  {
    id: 'interior-cleaning',
    title: 'Innvendig rengjøring',
    description: 'Grundig støvsuging og rengjøring av interiør og seter, innvendig vindusvask og rengjøring av gummimatter. Interiøret tørkes grundig etter behandlingen.',
    priceNok: 2299,
    group: 'car-care',
  },
  {
    id: 'chassis-treatment',
    title: 'Chassisbehandling',
    description: 'Grundig vask av understellet og fjerning av rust og fett før behandling. Deretter påføres et egnet beskyttelsesmiddel for å beskytte mot rust og slitasje.',
    priceNok: 4299,
    group: 'car-care',
  },
  {
    id: 'eu-inspection',
    title: 'EU-kontroll',
    description: 'EU-kontroll av bilen mens du er bortreist.',
    priceNok: 1399,
    group: 'vehicle-service',
  },
  {
    id: 'tire-change',
    title: 'Hjulskifte',
    description: 'Skifte av hjul mens bilen står parkert.',
    priceNok: 499,
    group: 'vehicle-service',
  },
  {
    id: 'wiper-and-washer-fluid',
    title: 'Bytte av vindusviskere og 3 l spylervæske',
    description: 'Bytte av vindusviskere og påfylling av 3 liter spylervæske.',
    priceNok: 999,
    group: 'vehicle-service',
  },
  {
    id: 'fuel-fill',
    title: 'Fylling av drivstoff',
    description: 'Fylling av drivstoff mens bilen står parkert. Pris er ikke oppgitt.',
    priceNok: null,
    group: 'vehicle-service',
  },
]

export const carCareServices = services.filter((service) => service.group === 'car-care')
export const vehicleServices = services.filter((service) => service.group === 'vehicle-service')
