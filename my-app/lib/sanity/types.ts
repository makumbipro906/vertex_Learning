import type {PortableTextBlock} from '@portabletext/types'

export type SanityImage = {
  alt: string | null
  asset: {
    _id: string
    url: string
    metadata: {
      lqip: string | null
      dimensions: {
        width: number
        height: number
        aspectRatio: number
      } | null
    } | null
  } | null
} | null

export type CourseSummary = {
  _id: string
  title: string
  slug: string
  summary: string | null
  coverImage: SanityImage
  level: 'beginner' | 'intermediate' | 'advanced'
  price: number | null
  isPopular: boolean
  studentCount: number | null
  moduleCount: number
  durationSeconds: number
  instructor: {
    _id: string
    name: string
    slug: string
    photo: SanityImage
  } | null
  category: {
    _id: string
    title: string
    slug: string
  } | null
}

export type CourseDetail = CourseSummary & {
  learningOutcomes: Array<{
    _key: string
    icon: string
    title: string
    description: string
  }>
  modules: Array<{
    _key: string
    title: string
    summary: string | null
    lessons: Array<{
      _id: string
      title: string
      slug: string
      durationSeconds: number
      isFreePreview: boolean
    } | null>
  }>
}

export type LessonDetail = {
  _id: string
  title: string
  slug: string
  videoUrl: string
  poster: SanityImage
  durationSeconds: number
  isFreePreview: boolean
  studentCount: number | null
  notes: PortableTextBlock[] | null
  keyPoints: string[]
  proTip: string | null
  resources: Array<{
    _key: string
    type: 'article' | 'documentation' | 'repository' | 'download' | 'link' | 'other'
    title: string
    description: string | null
    url: string
  }>
  courses: Array<{
    _id: string
    title: string
    slug: string
    modules: Array<{
      _key: string
      title: string
      summary: string | null
      lessonIds: string[]
    }>
  }>
}

export type InstructorDetail = {
  _id: string
  name: string
  slug: string
  photo: SanityImage
  expertise: string[]
  bio: PortableTextBlock[] | null
  courses: Array<Pick<CourseSummary, '_id' | 'title' | 'slug' | 'coverImage'>>
}

export type CategorySummary = {
  _id: string
  title: string
  slug: string
  description: string | null
  courseCount: number
}

export type LessonSearchResult = {
  _id: string
  title: string
  slug: string
  videoUrl: string
  poster: SanityImage
  durationSeconds: number
  keyPoints: string[]
  notesText: string
  courses: Array<{
    _id: string
    title: string
    slug: string
    modules: Array<{
      _key: string
      title: string
      lessonIds: string[]
    }>
  }>
}
