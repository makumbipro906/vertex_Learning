import {category} from './documents/category'
import {course} from './documents/course'
import {instructor} from './documents/instructor'
import {lesson} from './documents/lesson'
import {courseModule} from './objects/course-module'
import {courseOutcome} from './objects/course-outcome'
import {lessonResource} from './objects/lesson-resource'

export const schemaTypes = [
  course,
  lesson,
  instructor,
  category,
  courseModule,
  courseOutcome,
  lessonResource,
]
