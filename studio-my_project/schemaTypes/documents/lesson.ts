import {DocumentVideoIcon} from '@sanity/icons/DocumentVideo'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const lesson = defineType({
  name: 'lesson',
  title: 'Lesson',
  type: 'document',
  icon: DocumentVideoIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(140),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'videoUrl',
      type: 'url',
      description: 'HTTPS URL for the YouTube, Vimeo, or Bunny video embed.',
      validation: (rule) =>
        rule.required().uri({scheme: ['https']}).custom((value) => {
          if (!value) return true

          let hostname: string
          try {
            hostname = new URL(value).hostname.toLowerCase()
          } catch {
            return 'Enter a valid HTTPS video URL.'
          }

          const isSupportedHost =
            hostname === 'youtu.be' ||
            hostname === 'youtube.com' ||
            hostname.endsWith('.youtube.com') ||
            hostname === 'vimeo.com' ||
            hostname.endsWith('.vimeo.com') ||
            hostname === 'mediadelivery.net' ||
            hostname.endsWith('.mediadelivery.net') ||
            hostname === 'b-cdn.net' ||
            hostname.endsWith('.b-cdn.net') ||
            hostname === 'bunnycdn.com' ||
            hostname.endsWith('.bunnycdn.com')

          return isSupportedHost || 'Use a YouTube, Vimeo, or Bunny video URL.'
        }),
    }),
    defineField({
      name: 'thumbnail',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration (seconds)',
      type: 'number',
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'freePreview',
      title: 'Free preview',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'studentCount',
      type: 'number',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'notes',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading', value: 'h2'},
            {title: 'Subheading', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
              {title: 'Code', value: 'code'},
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'keyPoints',
      title: 'In this lesson you will',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: 'proTip',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(280),
    }),
    defineField({
      name: 'resources',
      type: 'array',
      of: [defineArrayMember({type: 'lessonResource'})],
      validation: (rule) => rule.max(12),
    }),
  ],
  preview: {
    select: {title: 'title', media: 'thumbnail'},
  },
})
