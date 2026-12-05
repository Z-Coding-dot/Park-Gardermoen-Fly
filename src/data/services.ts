export interface ServiceInfo {
  id: string;
  title: string;
  description: string;
  confirmed: boolean;
  href: string;
}

export const services: ServiceInfo[] = [
  { id: 'parking', title: 'Parkering', description: 'Oversikt over parkering ved Gardermoen.', confirmed: true, href: '/priser' },
  { id: 'long-term', title: 'Langtidsparkering', description: 'Enkel parkering når reisen er planlagt over flere dager.', confirmed: false, href: '/langtidsparkering' },
  { id: 'ev', title: 'Elbil-parkering', description: 'Informasjon om muligheter for elbil lades først når det er bekreftet av virksomheten.', confirmed: false, href: '/elbil-parkering' },
  { id: 'care', title: 'Bilpleie', description: 'Mulige tilleggstjenester vises bare når de er aktivert.', confirmed: false, href: '/bilpleie' },
]
