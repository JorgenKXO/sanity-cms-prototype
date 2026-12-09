import {BlockContentIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {ContentBuilderInput} from '../components/ContentBuilderInput'
import {SectionIconInput} from '../components/SectionIconInput'
import {articleContentBlocks, sectionArticleTextBlock, sectionIconOptions} from './articleContentBlocks'
import {articleType} from './articleType'
import {tilknyttedeVarslerDecoration} from './varsler/tilknyttedeVarsler'

export const pageSectionType = defineType({
  name: 'pageSection',
  title: 'Seksjon',
  type: 'object',
  icon: BlockContentIcon,
  options: {collapsible: true, collapsed: true},
  fields: [
    defineField({
      name: 'heading',
      title: 'Overskrift',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Ikon',
      type: 'string',
      options: {list: sectionIconOptions.map(({title, value}) => ({title, value}))},
      components: {input: SectionIconInput},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Innhold',
      type: 'array',
      components: {input: ContentBuilderInput},
      of: [
        ...articleContentBlocks,
        defineArrayMember({type: 'accordionGroup'}),
        defineArrayMember({type: 'lenkeliste'}),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {heading: 'heading', content: 'content'},
    prepare: ({heading, content}) => {
      const count = Array.isArray(content) ? content.length : 0
      return {
        title: heading || 'Seksjon',
        subtitle: `Seksjon · ${count} ${count === 1 ? 'blokk' : 'blokker'}`,
      }
    },
  },
})

export const sectionPageType = defineType({
  name: 'sectionPage',
  title: 'Seksjonsside',
  type: 'document',
  icon: BlockContentIcon,
  groups: articleType.groups,
  fields: [
    ...articleType.fields.filter((field) => field.name !== 'content'),
    defineField({
      name: 'sections',
      title: 'Seksjoner',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'pageSection'})],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  renderMembers: (members) => [...members, tilknyttedeVarslerDecoration],
  preview: articleType.preview,
})

export const pageSectionV2Type = defineType({
  ...pageSectionType,
  name: 'pageSectionV2',
  fields: [
    ...pageSectionType.fields.filter((field) => field.name !== 'content'),
    defineField({
      name: 'content',
      title: 'Innhold',
      type: 'array',
      of: [
        sectionArticleTextBlock,
        ...articleContentBlocks.filter((member) =>
          !['tekst', 'bildeOgTekst', 'krise'].includes(member.name || member.type)),
        defineArrayMember({type: 'accordionGroup'}),
        defineArrayMember({type: 'lenkeliste'}),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
})

export const sectionPageV2Type = defineType({
  ...sectionPageType,
  name: 'sectionPageV2',
  title: 'Seksjonsside V2',
  fields: [
    ...sectionPageType.fields.filter((field) => field.name !== 'sections'),
    defineField({
      name: 'sections',
      title: 'Seksjoner',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'pageSectionV2'})],
      validation: (rule) => rule.required().min(1),
    }),
  ],
})
