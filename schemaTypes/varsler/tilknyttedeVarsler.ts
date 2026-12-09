import {defineIncomingReferenceDecoration} from 'sanity/structure'

// Viser varsler og krisepanel som peker til siden. Referansene administreres fra varselet,
// derfor er oppretting og kobling fra siden ikke tilgjengelig.
export const tilknyttedeVarslerDecoration = defineIncomingReferenceDecoration({
  name: 'tilknyttedeVarsler',
  title: 'Tilknyttede varsler',
  types: [{type: 'globalVarselPanel'}, {type: 'globalKrisePanel'}],
  // Referansen er bare aktiv når varselet er satt til «Bestemte sider».
  filter: 'visningsomrade == "sider"',
  creationAllowed: false,
})
