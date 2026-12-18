import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {defineField, defineType} from 'sanity'

export const courseOutcome = defineType({
  name: 'courseOutcome',
  title: 'Learning outcome',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'icon',
      type: 'string',
      description: 'Semantic icon name for the frontend, such as code or rocket.',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required().max(180),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'description'},
  },
})
