import {BlockContentIcon, EarthGlobeIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {ContentBuilderInput} from '../components/ContentBuilderInput'
import {articleContentBlocks} from './articleContentBlocks'
import {tilknyttedeVarslerDecoration} from './varsler/tilknyttedeVarsler'
import {highlightedIntroFields, highlightedIntroGroup} from './shared/highlightedIntroFields'
export {articleTextBlock} from './articleContentBlocks'

import {kategoriOptions} from './kategoriOptions'

type PortableTextBlockPreview = {
  _type: string
  children?: {text?: string}[]
}

function blockText(blocks?: PortableTextBlockPreview[]) {
  const firstBlock = blocks?.find((block) => block._type === 'block')
  return firstBlock?.children?.map((child) => child.text || '').join('') || ''
}

// Ingressen tillater kun ren tekst, uten formatering eller lenker.
const ingressBlock = defineArrayMember({
  type: 'block',
  styles: [{title: 'Normal', value: 'normal'}],
  lists: [],
  marks: {
    decorators: [],
    annotations: [],
  },
})

const contentMembers = [
  ...articleContentBlocks,
  defineArrayMember({type: 'accordionGroup'}),
  defineArrayMember({type: 'lenkeliste'}),
]

export const articleType = defineType({
  name: 'article',
  title: 'Artikkel',
  type: 'document',
  groups: [
    highlightedIntroGroup(),
    {name: 'content', title: 'Hovedinnhold', icon: BlockContentIcon},
    {name: 'navigationSeo', title: 'Kategori og SEO', icon: EarthGlobeIcon},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Tittel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Nettadresse',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ingress',
      title: 'Ingress',
      type: 'array',
      of: [ingressBlock],
      validation: (rule) => rule.required(),
    }),
    ...highlightedIntroFields(),
    defineField({
      name: 'kategori',
      title: 'Kategori',
      description: 'Hvilken tematisk mappe artikkelen hører til.',
      type: 'string',
      group: 'navigationSeo',
      options: {
        list: [...kategoriOptions],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'content',
      title: 'Innhold',
      type: 'array',
      group: 'content',
      components: {input: ContentBuilderInput},
      of: contentMembers,
      validation: (rule) => rule.required().min(1),
    }),
  ],
  renderMembers: (members) => [...members, tilknyttedeVarslerDecoration],
  preview: {
    select: {
      title: 'title',
      ingress: 'ingress',
    },
    prepare({title, ingress}) {
      return {
        title,
        subtitle: blockText(ingress),
      }
    },
  },
})
