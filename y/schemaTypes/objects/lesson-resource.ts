import {LinkIcon} from '@sanity/icons/Link'
import {defineField, defineType} from 'sanity'

export const lessonResource = defineType({
  name: 'lessonResource',
  title: 'Lesson resource',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'type',
      type: 'string',
      options: {
        list: [
          {title: 'Article', value: 'article'},
          {title: 'Documentation', value: 'documentation'},
          {title: 'Repository', value: 'repository'},
          {title: 'Download', value: 'download'},
          {title: 'Link', value: 'link'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: 'url',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'type'},
  },
})
