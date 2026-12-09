import {ErrorOutlineIcon, WarningOutlineIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import type {ComponentType} from 'react'

import {informasjonTextBlock} from '../panelTypes'
import {varselVisningFields} from './varselVisning'

function createVarselDokumentType(options: {
  name: string
  title: string
  icon: ComponentType
}) {
  return defineType({
    name: options.name,
    title: options.title,
    type: 'document',
    icon: options.icon,
    fields: [
      defineField({
        name: 'title',
        title: 'Tittel',
        type: 'string',
      }),
      defineField({
        name: 'content',
        title: 'Innhold',
        type: 'array',
        of: [informasjonTextBlock],
        validation: (rule) => rule.required(),
      }),
      ...varselVisningFields,
    ],
    preview: {
      select: {title: 'title'},
      prepare({title}) {
        return {title: title || options.title}
      },
    },
  })
}

export const globalVarselPanelType = createVarselDokumentType({
  name: 'globalVarselPanel',
  title: 'Varselpanel',
  icon: ErrorOutlineIcon,
})

export const globalKrisePanelType = createVarselDokumentType({
  name: 'globalKrisePanel',
  title: 'Krisepanel',
  icon: WarningOutlineIcon,
})
