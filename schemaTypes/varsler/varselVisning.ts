import {defineField} from 'sanity'

// Mock-data for prototypen. Erstattes når tematiske metadata finnes på sidene.
const temaOptions = [
  {title: 'Aksjer og verdipapirer', value: 'aksjer-og-verdipapirer'},
  {title: 'Aksjonærregisteroppgaven', value: 'aksjonaerregisteroppgaven'},
  {title: 'A-meldingen', value: 'a-meldingen'},
  {title: 'Arbeid', value: 'arbeid'},
  {title: 'Arbeidsgiver', value: 'arbeidsgiver'},
  {title: 'Arv og gave', value: 'arv-og-gave'},
  {title: 'Bank og lån', value: 'bank-og-lan'},
  {title: 'Bil og kjøretøy', value: 'bil-og-kjoretoy'},
  {title: 'Bolig og eiendom', value: 'bolig-og-eiendom'},
  {title: 'Familie og helse', value: 'familie-og-helse'},
  {title: 'Finnmark og Svalbard', value: 'finnmark-og-svalbard'},
  {title: 'Bransjer med egne regler', value: 'bransjer-med-egne-regler'},
  {title: 'Folkeregister', value: 'folkeregister'},
  {title: 'Hobby eller næring', value: 'hobby-eller-naering'},
  {title: 'Innkreving og betaling', value: 'innkreving-og-betaling'},
  {title: 'Internprising', value: 'internprising'},
  {title: 'Kontakt oss', value: 'kontakt-oss'},
  {title: 'Merverdiavgift', value: 'merverdiavgift'},
  {title: 'Offentlig støtte', value: 'offentlig-stotte'},
  {title: 'Samisk', value: 'samisk'},
  {title: 'Skatt næring', value: 'skatt-naering'},
  {title: 'Skattekort og forskudd', value: 'skattekort-og-forskudd'},
  {title: 'Skattemelding person', value: 'skattemelding-person'},
  {title: 'Skatteoppgjør', value: 'skatteoppgjor'},
  {title: 'Suppleringsskatt', value: 'suppleringsskatt'},
  {title: 'Særavgift', value: 'saeravgift'},
  {title: 'Til og fra Norge og Utenlandsk', value: 'til-og-fra-norge-og-utenlandsk'},
  {title: 'Tredjepartsopplysninger', value: 'tredjepartsopplysninger'},
  {title: 'Trygd og pensjon', value: 'trygd-og-pensjon'},
]

// Dokumenttyper som er sider i prototypen. Forside er eget dokument.
const sideTyper = ['article', 'sectionPage', 'sectionPageV2', 'navigationPage', 'forside']

type SideReferanse = {_ref?: string; _id?: string} | undefined

export const varselVisningFields = [
  defineField({
    name: 'visningsomrade',
    title: 'Hvor skal varselet vises?',
    type: 'string',
    initialValue: 'alle',
    options: {
      list: [
        {title: 'Alle sider', value: 'alle'},
        {title: 'Sider med valgte temaer', value: 'temaer'},
        {title: 'Bestemte sider', value: 'sider'},
      ],
      layout: 'radio',
    },
  }),
  defineField({
    name: 'sider',
    title: 'Sider',
    type: 'array',
    of: [
      {
        type: 'reference',
        to: sideTyper.map((type) => ({type})),
        options: {
          disableNew: true,
          // Ekskluderer sider som allerede er valgt, også som utkast.
          filter: ({parent}) => {
            const valgte = ((parent ?? []) as SideReferanse[])
              .map((side) => side?._ref)
              .filter((ref): ref is string => Boolean(ref))
              .map((ref) => ref.replace(/^drafts\./, ''))
            return {
              filter: '!(_id in $ekskluder) && !(_id in $utkast)',
              params: {
                ekskluder: valgte,
                utkast: valgte.map((ref) => `drafts.${ref}`),
              },
            }
          },
        },
      },
    ],
    hidden: ({parent}) => parent?.visningsomrade !== 'sider',
    validation: (rule) =>
      rule.custom((sider: SideReferanse[] | undefined, context) => {
        const visningsomrade = (context.parent as {visningsomrade?: string} | undefined)?.visningsomrade
        if (visningsomrade !== 'sider') return true
        if (!sider?.length) return 'Velg minst én side'
        const refs = sider.map((side) => side?._ref)
        return new Set(refs).size === refs.length || 'Samme side kan bare velges én gang'
      }),
  }),
  defineField({
    name: 'temaer',
    title: 'Temaer',
    type: 'array',
    of: [{type: 'string'}],
    options: {
      list: temaOptions,
    },
    hidden: ({parent}) => parent?.visningsomrade !== 'temaer',
    validation: (rule) =>
      rule.custom((temaer: string[] | undefined, context) => {
        const visningsomrade = (context.parent as {visningsomrade?: string} | undefined)?.visningsomrade
        if (visningsomrade !== 'temaer') return true
        if (!temaer?.length) return 'Velg minst ett tema'
        const gyldige = temaOptions.map((tema) => tema.value)
        return temaer.every((tema) => gyldige.includes(tema)) || 'Ugyldig tema'
      }),
  }),
]
