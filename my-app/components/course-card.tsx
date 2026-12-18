import Link from "next/link";
import type { CourseSummary } from "@/lib/sanity/types";
import { formatDuration } from "@/lib/format-duration";
import { ProgressRing } from "@/components/progress-ring";

function CourseIcon({ course }: { course: CourseSummary }) {
  const title = course.title.toLowerCase();
  if (title.includes("docker")) {
    return (
      <svg className="docker-logo" viewBox="0 0 88 64" aria-hidden="true">
        <path d="M5 36c5 14 16 21 31 21 20 0 32-9 38-25h-9c-1-7-5-12-12-15 1 7-2 12-7 15H5Z" fill="#48a8d8" stroke="#111" strokeWidth="2" />
        <g fill="#48a8d8" stroke="#111" strokeWidth="1.5">
          <rect x="13" y="26" width="8" height="8" /><rect x="23" y="26" width="8" height="8" />
          <rect x="33" y="26" width="8" height="8" /><rect x="43" y="26" width="8" height="8" />
          <rect x="23" y="16" width="8" height="8" /><rect x="33" y="16" width="8" height="8" />
          <rect x="43" y="16" width="8" height="8" /><rect x="33" y="6" width="8" height="8" />
        </g>
        <path d="M77 30c4 0 7 3 7 7" fill="none" stroke="#111" strokeWidth="2" />
      </svg>
    );
  }
  if (title.includes("typescript")) {
    return <span className="ts-logo">TS</span>;
  }
  if (title.includes("next")) {
    return <span className="next-logo">N</span>;
  }
  return <span className="category-logo">{course.category?.title?.charAt(0) ?? "V"}</span>;
}

function CourseMetaIcon({ kind }: { kind: "level" | "duration" | "modules" }) {
  if (kind === "level") {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <rect x="2" y="12" width="2" height="4" rx="1" fill="currentColor" />
        <rect x="7" y="8" width="2" height="8" rx="1" fill="currentColor" />
        <rect x="12" y="4" width="2" height="12" rx="1" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "duration") {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M9 5v4l3 2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <rect x="4" y="2.5" width="10" height="13" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7 6h4M7 9h4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function CourseCard({ course }: { course: CourseSummary }) {
  return (
    <Link className="course-card" href={`/courses/${course.slug}`}>
      <ProgressRing courseId={course._id} size={54} label={`${course.title} progress`} />
      <div className="course-icon" aria-hidden="true">
        <CourseIcon course={course} />
      </div>
      <h3>{course.title}</h3>
      <p>{course.summary || "A practical course from the Vertex learning library."}</p>
      <div className="course-meta">
        <span className="level">
          <CourseMetaIcon kind="level" />
          {course.level}
        </span>
        <span className="duration">
          <CourseMetaIcon kind="duration" />
          {formatDuration(course.durationSeconds)}
        </span>
        <span className="modules">
          <CourseMetaIcon kind="modules" />
          {course.moduleCount} modules
        </span>
      </div>
    </Link>
  );
}
