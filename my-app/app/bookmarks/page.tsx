import Link from "next/link";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { CourseCard } from "@/components/course-card";
import { CourseHeader } from "@/components/course-header";
import { getBookmarkedCourseIds } from "@/lib/bookmarks";
import { getCourses } from "@/lib/sanity/data";
import type { CourseSummary } from "@/lib/sanity/types";

async function BookmarkedCourses() {
  let userId: string | null = null;
  try {
    ({userId} = await auth());
  } catch {
    return (
      <div className="route-state" role="alert">
        <strong>Bookmarks could not be loaded</strong>
        <p>Please try again.</p>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="route-state">
        <strong>Sign in to view your bookmarks</strong>
        <p>Your saved courses will appear here.</p>
      </div>
    );
  }

  let courses: CourseSummary[] = [];
  let bookmarkedIds: string[] = [];
  try {
    [courses, bookmarkedIds] = await Promise.all([
      getCourses(),
      getBookmarkedCourseIds(userId),
    ]);
  } catch {
    return (
      <div className="route-state" role="alert">
        <strong>Bookmarks could not be loaded</strong>
        <p>Please try again.</p>
      </div>
    );
  }

  const bookmarkedCourses = courses.filter((course) => bookmarkedIds.includes(course._id));

  if (bookmarkedCourses.length === 0) {
    return (
      <div className="route-state">
        <strong>No bookmarked courses yet</strong>
        <p>Open a course and use its bookmark button to save it here.</p>
        <Link className="course-secondary-action" href="/courses">Browse Courses</Link>
      </div>
    );
  }

  return (
    <div className="course-grid catalog-grid">
      {bookmarkedCourses.map((course) => <CourseCard course={course} key={course._id} />)}
    </div>
  );
}

export default function BookmarksPage() {
  return (
    <main className="detail-page courses-page">
      <CourseHeader />
      <Link className="back-link" href="/">Back to home</Link>
      <header className="catalog-heading">
        <span className="detail-eyebrow">Saved learning</span>
        <h1>Bookmarks</h1>
        <p>All the courses you have saved for later.</p>
      </header>
      <Suspense fallback={<div className="route-state" role="status">Loading bookmarks...</div>}>
        <BookmarkedCourses />
      </Suspense>
    </main>
  );
}
