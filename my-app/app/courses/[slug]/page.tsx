import Image from "next/image";
import Link from "next/link";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {Suspense} from "react";
import {CourseBookmark} from "@/components/course-bookmark";
import {CourseHeader} from "@/components/course-header";
import {CourseOutline} from "@/components/course-outline";
import {CourseRefreshButton} from "@/components/course-refresh-button";
import {ProgressRing} from "@/components/progress-ring";
import {formatDuration} from "@/lib/format-duration";
import {getCourseBySlug} from "@/lib/sanity/data";

type CoursePageProps = {
  params: Promise<{slug: string}>;
};

function CourseMetaIcon({kind}: {kind: "level" | "duration" | "modules" | "students"}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (kind === "level") {
    return (
      <svg {...common}>
        <path d="M5 19v-5M10 19V9M15 19V5M20 19V2" />
      </svg>
    );
  }
  if (kind === "duration") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  if (kind === "modules") {
    return (
      <svg {...common}>
        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M14 3v5h5" />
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

function OutcomeIcon({name}: {name: string}) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  const icon = name.toLowerCase();

  if (icon.includes("database") || icon.includes("data")) {
    return (
      <svg {...common}>
        <ellipse cx="32" cy="13" rx="19" ry="8" />
        <path d="M13 13v38c0 4 9 8 19 8s19-4 19-8V13M13 32c0 4 9 8 19 8s19-4 19-8" />
      </svg>
    );
  }
  if (icon.includes("cloud") || icon.includes("deploy")) {
    return (
      <svg {...common}>
        <path d="M18 47h29a10 10 0 0 0 1-20 16 16 0 0 0-30-4 12 12 0 0 0 0 24Z" />
      </svg>
    );
  }
  if (icon.includes("gauge") || icon.includes("performance")) {
    return (
      <svg {...common}>
        <path d="M10 48a24 24 0 1 1 44 0" />
        <path d="m32 34 12-11M18 40h2M32 17v2M46 40h2" />
        <circle cx="32" cy="34" r="3" />
      </svg>
    );
  }
  if (icon.includes("layer") || icon.includes("stack")) {
    return (
      <svg {...common}>
        <path d="m32 8 23 13-23 13L9 21 32 8Z" />
        <path d="m9 32 23 13 23-13M9 43l23 13 23-13" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="32" cy="32" r="22" />
      <path d="m22 32 7 7 14-15" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function StartLearningAction({
  href,
  className,
}: {
  href: string | null;
  className: string;
}) {
  if (!href) {
    return (
      <button className={className} type="button" disabled>
        Start Learning
        <ArrowIcon />
      </button>
    );
  }

  return (
    <Link className={className} href={href}>
      Start Learning
      <ArrowIcon />
    </Link>
  );
}

function CourseLoading() {
  return (
    <section className="course-loading" role="status" aria-live="polite">
      <span className="sr-only">Loading course details</span>
      <div className="course-loading-cover" />
      <div className="course-loading-copy">
        <div />
        <div />
        <div />
      </div>
    </section>
  );
}

function CourseLoadError() {
  return (
    <section className="course-state" role="alert">
      <span className="detail-eyebrow">Learning library</span>
      <h1>This course could not be loaded.</h1>
      <p>Course details are temporarily unavailable. Try again, or return to all courses.</p>
      <div className="course-state-actions">
        <CourseRefreshButton />
        <Link className="course-secondary-action" href="/courses">All Courses</Link>
      </div>
    </section>
  );
}

async function CourseContent({params}: CoursePageProps) {
  const {slug} = await params;
  let course;
  try {
    course = await getCourseBySlug(slug);
  } catch (error) {
    console.error(
      "Course content could not be loaded",
      error instanceof Error ? error.name : "UnknownError",
    );
    return <CourseLoadError />;
  }

  if (!course) notFound();

  const firstLesson = course.modules
    .flatMap((module) => module.lessons)
    .find((lesson) => lesson !== null && lesson.slug);
  const firstLessonHref = firstLesson ? `/lessons/${firstLesson.slug}` : null;
  const coverImageUrl = course.coverImage?.asset?.url;
  const totalDuration = course.durationSeconds > 0
    ? formatDuration(course.durationSeconds)
    : null;
  const studentCount = course.studentCount === null
    ? null
    : new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(course.studentCount);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    ...(course.summary ? {description: course.summary} : {}),
    ...(coverImageUrl ? {image: coverImageUrl} : {}),
    educationalLevel: course.level,
  };

  return (
    <>
      <div className="course-detail">
        <nav className="course-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/courses">All Courses</Link>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
          <span aria-current="page">{course.title}</span>
        </nav>

        <section className="course-hero" aria-labelledby="course-title">
          <figure className="course-cover">
            {coverImageUrl ? (
              <Image
                src={coverImageUrl}
                alt={course.coverImage?.alt || `${course.title} course cover`}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 760px) 100vw, 280px"
                className="course-cover-image"
              />
            ) : (
              <div className="course-cover-missing" role="img" aria-label="No course cover image available">
                <span>Cover image unavailable</span>
              </div>
            )}
          </figure>

          <div className="course-hero-copy">
            {course.isPopular ? <span className="course-popular">Popular</span> : null}
            <h1 id="course-title">{course.title}</h1>
            {course.summary ? (
              <section className="course-description" aria-labelledby="course-description-title">
                <h2 id="course-description-title">Course overview</h2>
                <p className="course-summary">{course.summary}</p>
              </section>
            ) : null}

            <ul className="course-stats" aria-label="Course details">
              <li>
                <CourseMetaIcon kind="level" />
                <span>{course.level}</span>
              </li>
              {totalDuration ? (
                <li>
                  <CourseMetaIcon kind="duration" />
                  <span>{totalDuration}</span>
                </li>
              ) : null}
              {course.modules.length > 0 ? (
                <li>
                  <CourseMetaIcon kind="modules" />
                  <span>{course.modules.length} modules</span>
                </li>
              ) : null}
              {studentCount !== null ? (
                <li>
                  <CourseMetaIcon kind="students" />
                  <span>{studentCount} students</span>
                </li>
              ) : null}
            </ul>

            <div className="course-actions">
              <StartLearningAction href={firstLessonHref} className="course-primary-action" />
              <Suspense fallback={<div className="course-bookmark-loading" role="status">Loading saved status</div>}>
                <CourseBookmark courseId={course._id} />
              </Suspense>
            </div>
            {!firstLessonHref ? (
              <p className="course-no-lessons">Lessons are not available yet.</p>
            ) : null}
          </div>
        </section>

        {course.learningOutcomes.length > 0 ? (
          <section className="course-outcomes" aria-labelledby="course-outcomes-title">
            <h2 id="course-outcomes-title">What you’ll learn</h2>
            <ul className="course-outcome-grid">
              {course.learningOutcomes.map((outcome) => (
                <li className="course-outcome-card" key={outcome._key}>
                  <OutcomeIcon name={outcome.icon} />
                  <div>
                    <h3>{outcome.title}</h3>
                    <p>{outcome.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="course-content" aria-labelledby="course-content-title">
          <div className="course-content-heading">
            <h2 id="course-content-title">Course Content</h2>
            <p>
              {course.modules.length} modules
              {totalDuration ? <><span aria-hidden="true"> · </span>{totalDuration}</> : null}
            </p>
          </div>
          <CourseOutline modules={course.modules} courseId={course._id} />
        </section>
      </div>

      <aside className="course-progress-bar" id="learning" aria-label="Course progress">
        <div className="course-progress-copy">
          <span>Your Progress</span>
          <strong>Course completion</strong>
        </div>
        <ProgressRing
          courseId={course._id}
          lessonIds={course.modules.flatMap((module) =>
            module.lessons.flatMap((lesson) => lesson ? [lesson._id] : []),
          )}
          size={58}
          label="Course progress"
        />
        <StartLearningAction href={firstLessonHref} className="course-primary-action" />
      </aside>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

export async function generateMetadata({params}: CoursePageProps): Promise<Metadata> {
  const {slug} = await params;
  try {
    const course = await getCourseBySlug(slug);
    if (!course) return {title: "Course not found | Vertex"};

    const coverImageUrl = course.coverImage?.asset?.url;
    return {
      title: `${course.title} | Vertex`,
      description: course.summary || undefined,
      openGraph: {
        title: course.title,
        description: course.summary || undefined,
        ...(coverImageUrl ? {images: [coverImageUrl]} : {}),
        type: "website",
      },
    };
  } catch (error) {
    console.error(
      "Course metadata could not be loaded",
      error instanceof Error ? error.name : "UnknownError",
    );
    return {title: "Course | Vertex"};
  }
}

export default function CoursePage({params}: CoursePageProps) {
  return (
    <main className="home course-shell">
      <CourseHeader />
      <Suspense fallback={<CourseLoading />}>
        <CourseContent params={params} />
      </Suspense>
    </main>
  );
}
