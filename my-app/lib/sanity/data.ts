import 'server-only'
import {getSanityClient} from './client'
import {
  CATEGORIES_QUERY,
  COURSE_BY_ID_QUERY,
  COURSE_BY_SLUG_QUERY,
  COURSES_QUERY,
  INSTRUCTOR_BY_SLUG_QUERY,
  LESSON_BY_SLUG_QUERY,
  LESSONS_SEARCH_QUERY,
} from './queries'
import type {
  CategorySummary,
  CourseDetail,
  CourseSummary,
  InstructorDetail,
  LessonDetail,
  LessonSearchResult,
} from './types'

export async function getCourses(): Promise<CourseSummary[]> {
  return getSanityClient().fetch<CourseSummary[]>(COURSES_QUERY)
}

export async function getCourseBySlug(slug: string): Promise<CourseDetail | null> {
  return getSanityClient().fetch<CourseDetail | null>(COURSE_BY_SLUG_QUERY, {slug})
}

export async function getPublishedCourseById(courseId: string): Promise<{_id: string} | null> {
  return getSanityClient().fetch<{_id: string} | null>(COURSE_BY_ID_QUERY, {courseId})
}

export async function getLessonBySlug(slug: string): Promise<LessonDetail | null> {
  return getSanityClient().fetch<LessonDetail | null>(LESSON_BY_SLUG_QUERY, {slug})
}

export async function getInstructorBySlug(slug: string): Promise<InstructorDetail | null> {
  return getSanityClient().fetch<InstructorDetail | null>(INSTRUCTOR_BY_SLUG_QUERY, {slug})
}

export async function getCategories(): Promise<CategorySummary[]> {
  return getSanityClient().fetch<CategorySummary[]>(CATEGORIES_QUERY)
}

export async function getLessonsForSearch(): Promise<LessonSearchResult[]> {
  return getSanityClient().fetch<LessonSearchResult[]>(LESSONS_SEARCH_QUERY)
}
