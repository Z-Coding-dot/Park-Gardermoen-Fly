export interface FaqItem { question: string; answer: string }
export interface FaqCategory { id: string; title: string; items: FaqItem[] }

export const faqCategories: FaqCategory[] = [
  {
    id: 'parking-and-prices',
    title: 'Parkering og priser',
    items: [
      {
        question: 'Hva koster langtidsparkering på Gardermoen hos Park Gardemoen Fly?',
        answer: 'Prisen avhenger av parkeringsperioden. Én dag koster 710 kr, og høysesongprisen er 781 kr. Prisene for lengre perioder publiseres når de er bekreftet.',
      },
      {
        question: 'Finnes det et kart som viser hvor parkeringen ligger på Gardermoen?',
        answer: 'Ja, kart over området ved Gardermoen vises på forsiden. Nøyaktig innleveringspunkt og veibeskrivelse legges inn når lokasjonen er bekreftet.',
      },
      {
        question: 'Kan jeg bestille elbillading sammen med parkering på Gardermoen?',
        answer: 'Ja. Elbillading tilbys sammen med parkering. Tilgjengelige valg og eventuell pris må bekreftes før de kan vises i bestillingsflyten.',
      },
    ],
  },
  {
    id: 'services',
    title: 'Tjenester og hjemkomst',
    items: [
      {
        question: 'Hva koster bilpolering hos Park Gardemoen Fly?',
        answer: 'Pris for bilpolering er ikke bekreftet ennå. Vi viser ikke et prisanslag før prislisten er lagt inn.',
      },
      {
        question: 'Hvilke fordeler får jeg med parkering med bilutlevering?',
        answer: 'Når du er tilbake, blir bilen kjørt opp til deg ved utsjekk. Praktisk informasjon om møtested og rutine kommer sammen med bekreftet lokasjonsinformasjon.',
      },
    ],
  },
]
