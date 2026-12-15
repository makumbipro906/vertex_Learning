import {defineQuery} from 'next-sanity'

const imageFields = /* groq */ `
  asset->{
    _id,
    url,
    metadata{
      lqip,
      dimensions{width, height, aspectRatio}
    }
  },
  alt
`

const courseSummaryFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  summary,
  "coverImage": coverImage{${imageFields}},
  level,
  price,
  "isPopular": coalesce(isPopular, popular, false),
  studentCount,
  "moduleCount": count(coalesce(modules, [])),
  "durationSeconds": math::sum(modules[].lessons[]->duration),
  "instructor": instructor->{
    _id,
    name,
    "slug": slug.current,
    "photo": photo{${imageFields}}
  },
  "category": category->{_id, title, "slug": slug.current}
`

export const COURSES_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && defined(slug.current)]
    | order(isPopular desc, title asc){
      ${courseSummaryFields}
    }
`)

export const COURSE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && slug.current == $slug][0]{
    ${courseSummaryFields},
    "learningOutcomes": coalesce(learningOutcomes, [])[]{
      _key,
      icon,
      title,
      description
    },
    "modules": coalesce(modules, [])[]{
      _key,
      title,
      summary,
      "lessons": coalesce(lessons, [])[]->{
        _id,
        title,
        "slug": slug.current,
        "durationSeconds": coalesce(durationSeconds, duration, 0),
        "isFreePreview": coalesce(isFreePreview, freePreview, false)
      }
    }
  }
`)

export const COURSE_BY_ID_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && _id == $courseId][0]{_id}
`)

export const LESSON_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "lesson" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    videoUrl,
    "poster": coalesce(poster, thumbnail){${imageFields}},
    "durationSeconds": coalesce(durationSeconds, duration, 0),
    "isFreePreview": coalesce(isFreePreview, freePreview, false),
    studentCount,
    notes,
    "keyPoints": coalesce(keyPoints, []),
    proTip,
    "resources": coalesce(resources, [])[]{
      _key,
      type,
      title,
      description,
      url
    },
    "courses": *[_type == "course" && references(^._id)]{
      _id,
      title,
      "slug": slug.current,
      "modules": coalesce(modules, [])[]{
        _key,
        title,
        summary,
        "lessonIds": coalesce(lessons, [])[]._ref
      }
    }
  }
`)

export const INSTRUCTOR_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "instructor" && slug.current == $slug][0]{
    _id,
    name,
    "slug": slug.current,
    "photo": photo{${imageFields}},
    "expertise": coalesce(expertise, []),
    bio,
    "courses": *[_type == "course" && instructor._ref == ^._id]{
      _id,
      title,
      "slug": slug.current,
      "coverImage": coverImage{${imageFields}}
    }
  }
`)

export const CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "category" && defined(slug.current)]
    | order(title asc){
      _id,
      title,
      "slug": slug.current,
      description,
      "courseCount": count(*[_type == "course" && category._ref == ^._id])
    }
`)

export const LESSONS_SEARCH_QUERY = defineQuery(/* groq */ `
  *[_type == "lesson" && defined(slug.current)]{
    _id,
    title,
    "slug": slug.current,
    videoUrl,
    "poster": coalesce(poster, thumbnail){${imageFields}},
    "durationSeconds": coalesce(durationSeconds, duration, 0),
    "keyPoints": coalesce(keyPoints, []),
    "notesText": pt::text(coalesce(notes, [])),
    "courses": *[_type == "course" && references(^._id)]{
      _id,
      title,
      "slug": slug.current,
      "modules": coalesce(modules, [])[]{
        _key,
        title,
        "lessonIds": coalesce(lessons, [])[]._ref
      }
    }
  }
`)
