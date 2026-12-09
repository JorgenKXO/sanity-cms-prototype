import {articleType} from './articleType'
import {pageSectionType, pageSectionV2Type, sectionPageType, sectionPageV2Type} from './sectionPageType'
import {
  articleAccordionGroupContentBlockType,
  articleBlockquoteContentBlockType,
  articleButtonContentBlockType,
  articleExampleContentBlockType,
  articleImageContentBlockType,
  articleImageTextContentBlockType,
  articleInformationContentBlockType,
  articleLinkListContentBlockType,
  articleOpenCloseContentBlockType,
  articleTextContentBlockType,
} from './articleContentBlocks'
import {
  navigationGroupHeadingType,
  navigationGroupType,
  navigationPageType,
  navigationTilePageType,
} from './navigationPageType'
import {informasjonPanelType, krisePanelType, rettskilderPanelType, varselPanelType} from './panelTypes'
import {siteSettingsType} from './siteSettingsType'
import {sharedContentType} from './sharedContentType'
import {
  bildeOgTekstPanelType,
  forsideNavigasjonsgruppeType,
  forsideNavigasjonskortType,
  forsideType,
} from './globaler/forsideType'
import {globalKrisePanelType, globalVarselPanelType} from './varsler/varselDokumentTypes'

export const schemaTypes = [
  siteSettingsType,
  articleTextContentBlockType,
  articleImageContentBlockType,
  articleImageTextContentBlockType,
  articleInformationContentBlockType,
  articleLinkListContentBlockType,
  articleButtonContentBlockType,
  articleOpenCloseContentBlockType,
  articleAccordionGroupContentBlockType,
  articleBlockquoteContentBlockType,
  articleExampleContentBlockType,
  sharedContentType,
  articleType,
  pageSectionType,
  sectionPageType,
  pageSectionV2Type,
  sectionPageV2Type,
  navigationPageType,
  navigationGroupHeadingType,
  navigationGroupType,
  navigationTilePageType,
  rettskilderPanelType,
  informasjonPanelType,
  varselPanelType,
  krisePanelType,
  forsideType,
  forsideNavigasjonsgruppeType,
  forsideNavigasjonskortType,
  bildeOgTekstPanelType,
  globalVarselPanelType,
  globalKrisePanelType,
]
