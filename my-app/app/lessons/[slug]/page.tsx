import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseBookmark } from "@/components/course-bookmark";
import { CourseHeader } from "@/components/course-header";
import { CourseRefreshButton } from "@/components/course-refresh-button";
import { LessonOutline, LessonTabs } from "@/components/lesson-ui";
import { LessonProgressTracker } from "@/components/progress-ring";
import { formatDuration } from "@/lib/format-duration";
import { getCourseBySlug, getLessonBySlug } from "@/lib/sanity/data";
import type { CourseDetail, LessonDetail } from "@/lib/sanity/types";

type LessonPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ start?: string }>;
};

type CourseLesson = NonNullable<CourseDetail["modules"][number]["lessons"][number]>;
type LessonEntry = {
  lesson: CourseLesson;
  moduleIndex: number;
  lessonIndex: number;
};

function getEmbed(videoUrl: string, startSeconds = 0) {
  try {
    const url = new URL(videoUrl);
    if (url.hostname.includes("youtu")) {
      const id = url.pathname.startsWith("/embed/")
        ? url.pathname.split("/").pop()
        : url.searchParams.get("v") ?? url.pathname.replace("/", "");
      return id
        ? `https://www.youtube-nocookie.com/embed/${id}?start=${startSeconds}&rel=0`
        : null;
    }
    if (url.hostname.includes("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}#t=${startSeconds}s` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function portableTextToText(
  blocks: NonNullable<Awaited<ReturnType<typeof getLessonBySlug>>>["notes"],
) {
  if (!blocks) return [];
  return blocks.flatMap((block) => {
    if (block._type !== "block" || !("children" in block)) return [];
    const text = block.children
      .filter((child) => child._type === "span")
      .map((child) => ("text" in child ? child.text : ""))
      .join("");
    return text ? [text] : [];
  });
}

function getLessonEntries(course: CourseDetail | null): LessonEntry[] {
  if (!course) return [];
  return course.modules.flatMap((module, moduleIndex) =>
    module.lessons.flatMap((lesson, lessonIndex) =>
      lesson ? [{ lesson, moduleIndex, lessonIndex }] : [],
    ),
  );
}

function LessonMetaIcon({ kind }: { kind: "duration" | "level" | "students" }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (kind === "duration") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  if (kind === "level") {
    return (
      <svg {...common}>
        <path d="M5 19v-5M10 19V9M15 19V5M20 19V2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 20v-1.5a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function LessonLoadError({ slug }: { slug: string }) {
  return (
    <main className="lesson-state" role="alert">
      <span className="detail-eyebrow">Learning library</span>
      <h1>This lesson could not be loaded.</h1>
      <p>Lesson details are temporarily unavailable. Try again, or return to all courses.</p>
      <div className="lesson-state-actions">
        <CourseRefreshButton />
        <Link className="course-secondary-action" href="/courses">
          All courses
        </Link>
      </div>
      <span className="sr-only">Lesson route: {slug}</span>
    </main>
  );
}

function LessonLoading() {
  return (
    <main className="lesson-loading" role="status" aria-live="polite">
      <span className="sr-only">Loading lesson</span>
      <div className="lesson-loading-sidebar" />
      <div className="lesson-loading-content">
        <div />
        <div />
        <div />
      </div>
    </main>
  );
}

async function LessonContent({ params, searchParams }: LessonPageProps) {
  const [{ slug }, search] = await Promise.all([params, searchParams]);
  let lesson: LessonDetail | null;
  try {
    lesson = await getLessonBySlug(slug);
  } catch (error) {
    console.error(
      "Lesson content could not be loaded",
      error instanceof Error ? error.name : "UnknownError",
    );
    return <LessonLoadError slug={slug} />;
  }

  if (!lesson) notFound();

  const relatedCourse = lesson.courses[0] ?? null;
  let course: CourseDetail | null = null;
  if (relatedCourse) {
    try {
      course = await getCourseBySlug(relatedCourse.slug);
    } catch (error) {
      console.error(
        "Lesson course outline could not be loaded",
        error instanceof Error ? error.name : "UnknownError",
      );
      return <LessonLoadError slug={slug} />;
    }
  }

  const startSeconds = Math.max(0, Number.parseInt(search.start ?? "0", 10) || 0);
  const embedUrl = getEmbed(lesson.videoUrl, startSeconds);
  const noteText = portableTextToText(lesson.notes);
  const lessonEntries = getLessonEntries(course);
  const currentEntryIndex = lessonEntries.findIndex(
    ({ lesson: courseLesson }) => courseLesson._id === lesson._id,
  );
  const currentEntry = lessonEntries[currentEntryIndex] ?? null;
  const previousEntry = currentEntryIndex > 0
    ? lessonEntries[currentEntryIndex - 1]
    : null;
  const nextEntry = currentEntryIndex >= 0
    ? lessonEntries[currentEntryIndex + 1] ?? null
    : null;
  const relatedModuleIndex = relatedCourse?.modules.findIndex((module) =>
    module.lessonIds.includes(lesson._id),
  ) ?? -1;
  const relatedModule = relatedModuleIndex >= 0
    ? relatedCourse?.modules[relatedModuleIndex] ?? null
    : null;
  const courseModule = currentEntry
    ? course?.modules[currentEntry.moduleIndex] ?? null
    : null;
  const moduleTitle = courseModule?.title ?? relatedModule?.title ?? null;
  const moduleIndex = currentEntry?.moduleIndex ?? relatedModuleIndex;
  const lessonIndex = currentEntry?.lessonIndex
    ?? relatedModule?.lessonIds.indexOf(lesson._id)
    ?? -1;
  const lessonNumber = moduleIndex >= 0 && lessonIndex >= 0
    ? `${moduleIndex + 1}.${lessonIndex + 1}`
    : null;
  const courseTitle = course?.title ?? relatedCourse?.title ?? null;
  const courseSlug = course?.slug ?? relatedCourse?.slug ?? null;
  const lessonSummary = noteText[0] ?? null;
  const studentCount = lesson.studentCount === null
    ? null
    : new Intl.NumberFormat("en").format(lesson.studentCount);

  return (
    <>
      {course ? (
        <LessonProgressTracker courseId={course._id} lessonId={lesson._id} />
      ) : null}
      <div className="lesson-layout">
        <LessonOutline
          course={course}
          courseTitle={courseTitle}
          courseSlug={courseSlug}
          currentLessonId={lesson._id}
        />

        <main className="lesson-main">
          <nav className="lesson-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/courses">All courses</Link></li>
              {courseTitle && courseSlug ? (
                <li><Link href={`/courses/${courseSlug}`}>{courseTitle}</Link></li>
              ) : null}
              {moduleTitle ? <li><span>{moduleTitle}</span></li> : null}
              <li><span aria-current="page">{lesson.title}</span></li>
            </ol>
          </nav>

          <header className="lesson-heading">
            <div className="lesson-heading-copy">
              {lessonNumber ? (
                <span className="lesson-number">Lesson {lessonNumber}</span>
              ) : null}
              {lesson.isFreePreview ? (
                <span className="lesson-preview-label">Free preview</span>
              ) : null}
              <h1>{lesson.title}</h1>
              {lessonSummary ? <p>{lessonSummary}</p> : null}
            </div>
            {course ? (
              <div className="lesson-heading-action">
                <Suspense fallback={<div className="course-bookmark-loading" role="status">Loading saved status</div>}>
                  <CourseBookmark courseId={course._id} />
                </Suspense>
              </div>
            ) : null}
          </header>

          <ul className="lesson-stats" aria-label="Lesson details">
            {lesson.durationSeconds > 0 ? (
              <li>
                <LessonMetaIcon kind="duration" />
                <span>{formatDuration(lesson.durationSeconds)}</span>
              </li>
            ) : null}
            {course ? (
              <li>
                <LessonMetaIcon kind="level" />
                <span>{course.level[0].toUpperCase()}{course.level.slice(1)}</span>
              </li>
            ) : null}
            {studentCount !== null ? (
              <li>
                <LessonMetaIcon kind="students" />
                <span>{studentCount} students</span>
              </li>
            ) : null}
          </ul>

          <section className="lesson-video" aria-label="Lesson video">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={lesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="lesson-video-fallback">
                This lesson video cannot be embedded by the configured provider.
              </div>
            )}
          </section>

          <LessonTabs
            overview={courseModule?.summary ?? null}
            keyPoints={lesson.keyPoints}
            proTip={lesson.proTip}
            resources={lesson.resources}
            notes={noteText}
          />
        </main>
      </div>

      <nav className="lesson-navigation" aria-label="Lesson navigation">
        {previousEntry ? (
          <Link
            className="lesson-navigation-link lesson-navigation-previous"
            href={`/lessons/${previousEntry.lesson.slug}`}
          >
            <span className="lesson-navigation-button">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5m6 6-6-6 6-6" />
              </svg>
              Previous lesson
            </span>
            <span className="lesson-navigation-copy">
              <span>{previousEntry.lesson.title}</span>
              {previousEntry.lesson.durationSeconds > 0 ? (
                <span>{formatDuration(previousEntry.lesson.durationSeconds)}</span>
              ) : null}
            </span>
          </Link>
        ) : (
          <span className="lesson-navigation-placeholder">You are at the first lesson</span>
        )}

        {nextEntry ? (
          <Link
            className="lesson-navigation-link lesson-navigation-next"
            href={`/lessons/${nextEntry.lesson.slug}`}
          >
            <span className="lesson-navigation-copy">
              <span>{nextEntry.lesson.title}</span>
              {nextEntry.lesson.durationSeconds > 0 ? (
                <span>{formatDuration(nextEntry.lesson.durationSeconds)}</span>
              ) : null}
            </span>
            <span className="lesson-navigation-button">
              Next lesson
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </Link>
        ) : courseSlug ? (
          <Link
            className="lesson-navigation-link lesson-navigation-next"
            href={`/courses/${courseSlug}`}
          >
            <span className="lesson-navigation-button">
              Course overview
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </Link>
        ) : null}
      </nav>
    </>
  );
}

export default function LessonPage(props: LessonPageProps) {
  return (
    <div className="home course-shell lesson-shell">
      <CourseHeader />
      <Suspense fallback={<LessonLoading />}>
        <LessonContent {...props} />
      </Suspense>
    </div>
  );
}
