import { Suspense } from "react";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { getCourses } from "@/lib/sanity/data";
import type { CourseSummary } from "@/lib/sanity/types";

async function CourseCatalog() {
  let courses: CourseSummary[] = [];
  let dataError: string | null = null;

  try {
    courses = await getCourses();
  } catch (error) {
    dataError = error instanceof Error ? error.message : "Sanity content is unavailable.";
  }

  return (
    <>
      {dataError ? (
        <div className="route-state" role="alert">
          <strong>Courses could not be loaded</strong>
          <p>{dataError}</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="route-state">
          <strong>No courses are available yet</strong>
          <p>Published courses will appear here.</p>
        </div>
      ) : (
        <div className="course-grid catalog-grid">
          {courses.map((course) => <CourseCard course={course} key={course._id} />)}
        </div>
      )}
    </>
  );
}

export default function CoursesPage() {
  return (
    <main className="detail-page courses-page">
      <Link className="back-link" href="/">Back to home</Link>
      <header className="catalog-heading">
        <span className="detail-eyebrow">Vertex learning library</span>
        <h1>All Courses</h1>
        <p>Practical courses to help you build real skills.</p>
      </header>
      <Suspense fallback={<div className="route-state" role="status">Loading courses...</div>}>
        <CourseCatalog />
      </Suspense>
    </main>
  );
}
