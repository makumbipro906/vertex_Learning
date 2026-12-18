"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { formatDuration } from "@/lib/format-duration";
import type { CourseDetail, LessonDetail } from "@/lib/sanity/types";
import { ProgressRing } from "@/components/progress-ring";

type CourseModule = CourseDetail["modules"][number];
type CourseLesson = NonNullable<CourseModule["lessons"][number]>;
type LessonResource = LessonDetail["resources"][number];

export function LessonOutline({
  course,
  courseTitle,
  courseSlug,
  currentLessonId,
}: {
  course: CourseDetail | null;
  courseTitle: string | null;
  courseSlug: string | null;
  currentLessonId: string;
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  if (!course) {
    return (
      <aside className="lesson-sidebar" aria-label="Course outline">
        <div className="lesson-sidebar-empty">
          {courseSlug ? (
            <Link href={`/courses/${courseSlug}`} className="lesson-sidebar-back">
              Back to course
            </Link>
          ) : (
            <Link href="/courses" className="lesson-sidebar-back">
              All courses
            </Link>
          )}
          {courseTitle ? (
            <p>The course outline is not available right now.</p>
          ) : null}
        </div>
      </aside>
    );
  }

  const activeModuleIndex = course.modules.findIndex((module) =>
    module.lessons.some((lesson) => lesson?._id === currentLessonId),
  );
  const lessonIds = course.modules.flatMap((module) =>
    module.lessons.flatMap((lesson) => lesson ? [lesson._id] : []),
  );
  const coverImageUrl = course.coverImage?.asset?.url;

  return (
    <aside className="lesson-sidebar" aria-label="Course outline">
      <button
        className="lesson-sidebar-toggle"
        type="button"
        aria-expanded={mobileExpanded}
        aria-controls="lesson-sidebar-content"
        onClick={() => setMobileExpanded((expanded) => !expanded)}
      >
        <span>Course content</span>
        <span className="lesson-sidebar-toggle-course">{course.title}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        className="lesson-sidebar-content"
        id="lesson-sidebar-content"
        data-mobile-expanded={mobileExpanded}
      >
        <Link href={`/courses/${course.slug}`} className="lesson-sidebar-back">
          Back to course
        </Link>

        <div className="lesson-course-card" id="learning">
          <Link
            href={`/courses/${course.slug}`}
            className="lesson-course-cover"
            aria-label={`${course.title} course page`}
          >
            {coverImageUrl ? (
              <Image
                src={coverImageUrl}
                alt={course.coverImage?.alt || `${course.title} course cover`}
                width={56}
                height={56}
                unoptimized
              />
            ) : (
              <span aria-hidden="true">{course.title.slice(0, 1)}</span>
            )}
          </Link>
          <div className="lesson-course-copy">
            <Link href={`/courses/${course.slug}`} className="lesson-course-title">
              {course.title}
            </Link>
            <span className="lesson-progress-label">Course progress</span>
          </div>
          <ProgressRing
            courseId={course._id}
            lessonIds={lessonIds}
            size={52}
            label={`${course.title} progress`}
          />
        </div>

        <div className="lesson-outline-list">
          {course.modules.map((module, moduleIndex) => {
            const durationSeconds = module.lessons.reduce(
              (total, lesson) => total + (lesson?.durationSeconds ?? 0),
              0,
            );

            return (
              <details
                className={`lesson-outline-module${moduleIndex === activeModuleIndex ? " is-active" : ""}`}
                key={module._key}
                open={moduleIndex === activeModuleIndex}
              >
                <summary>
                  <span className="lesson-module-number">{moduleIndex + 1}</span>
                  <span className="lesson-module-copy">
                    <span className="lesson-module-title">{module.title}</span>
                    {durationSeconds > 0 ? (
                      <span className="lesson-module-duration">
                        {formatDuration(durationSeconds)}
                      </span>
                    ) : null}
                  </span>
                  <svg className="lesson-module-chevron" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                {module.lessons.some(Boolean) ? (
                  <ol className="lesson-outline-lessons">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <LessonOutlineItem
                        key={lesson?._id ?? `${module._key}-${lessonIndex}`}
                        lesson={lesson}
                        moduleIndex={moduleIndex}
                        lessonIndex={lessonIndex}
                        currentLessonId={currentLessonId}
                      />
                    ))}
                  </ol>
                ) : (
                  <p className="lesson-outline-empty">
                    Lessons for this module are being prepared.
                  </p>
                )}
              </details>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

function LessonOutlineItem({
  lesson,
  moduleIndex,
  lessonIndex,
  currentLessonId,
}: {
  lesson: CourseLesson | null;
  moduleIndex: number;
  lessonIndex: number;
  currentLessonId: string;
}) {
  if (!lesson) return null;

  const isCurrent = lesson._id === currentLessonId;

  return (
    <li className={isCurrent ? "is-current" : undefined}>
      <Link
        href={`/lessons/${lesson.slug}`}
        aria-current={isCurrent ? "page" : undefined}
      >
        <span className="lesson-outline-marker" aria-hidden="true">
          {isCurrent ? (
            <svg viewBox="0 0 24 24">
              <path d="m9 6 10 6-10 6V6Z" />
            </svg>
          ) : null}
        </span>
        <span className="lesson-outline-lesson-copy">
          <span className="lesson-outline-lesson-title">{lesson.title}</span>
          {isCurrent ? (
            <span className="lesson-outline-now-playing">Now playing</span>
          ) : lesson.durationSeconds > 0 ? (
            <span className="lesson-outline-lesson-duration">
              {formatDuration(lesson.durationSeconds)}
            </span>
          ) : null}
        </span>
        <span className="sr-only">
          Lesson {moduleIndex + 1}.{lessonIndex + 1}
          {isCurrent ? ", now playing" : ""}
        </span>
      </Link>
    </li>
  );
}

export function LessonTabs({
  overview,
  keyPoints,
  proTip,
  resources,
  notes,
}: {
  overview: string | null;
  keyPoints: string[];
  proTip: string | null;
  resources: LessonResource[];
  notes: string[];
}) {
  const [activeTab, setActiveTab] = useState<"content" | "notes">("content");
  const contentTabRef = useRef<HTMLButtonElement>(null);
  const notesTabRef = useRef<HTMLButtonElement>(null);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextTab: "content" | "notes" | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      nextTab = activeTab === "content" ? "notes" : "content";
    } else if (event.key === "Home") {
      nextTab = "content";
    } else if (event.key === "End") {
      nextTab = "notes";
    }

    if (!nextTab) return;

    event.preventDefault();
    setActiveTab(nextTab);
    if (nextTab === "content") {
      contentTabRef.current?.focus();
    } else {
      notesTabRef.current?.focus();
    }
  }

  return (
    <section className="lesson-material" aria-label="Lesson materials">
      <div className="lesson-tabs" role="tablist" aria-label="Lesson content">
        <button
          ref={contentTabRef}
          id="lesson-content-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "content"}
          aria-controls="lesson-content-panel"
          tabIndex={activeTab === "content" ? 0 : -1}
          onClick={() => setActiveTab("content")}
          onKeyDown={handleTabKeyDown}
        >
          Lesson Content
        </button>
        <button
          ref={notesTabRef}
          id="lesson-notes-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "notes"}
          aria-controls="lesson-notes-panel"
          tabIndex={activeTab === "notes" ? 0 : -1}
          onClick={() => setActiveTab("notes")}
          onKeyDown={handleTabKeyDown}
        >
          Notes
        </button>
      </div>

      <div
        className="lesson-tab-panel"
        id="lesson-content-panel"
        role="tabpanel"
        aria-labelledby="lesson-content-tab"
        tabIndex={0}
        hidden={activeTab !== "content"}
      >
        {overview ? (
          <section className="lesson-overview">
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>
        ) : null}

        {keyPoints.length > 0 ? (
          <section className="lesson-key-points">
            <h2>In this lesson you will</h2>
            <ul>
              {keyPoints.map((point) => (
                <li key={point}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8 12 2.5 2.5L16 9" />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {proTip ? (
          <aside className="lesson-pro-tip">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18h6M10 21h4m-2-19a7 7 0 0 0-4 12.75c.8.55 1 1.25 1 2.25h6c0-1 .2-1.7 1-2.25A7 7 0 0 0 12 2Z" />
              <path d="M12 5v2m-4.25.25 1.4 1.4m7.1-1.4-1.4 1.4" />
            </svg>
            <div>
              <h2>Pro Tip</h2>
              <p>{proTip}</p>
            </div>
          </aside>
        ) : null}

        {resources.length > 0 ? (
          <section className="lesson-resources">
            <h2>Resources</h2>
            <ul>
              {resources.map((resource) => (
                <li key={resource._key}>
                  <a href={resource.url} target="_blank" rel="noreferrer">
                    <span className="lesson-resource-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                        <path d="M14 3v5h5m-8 5 2-2 2 2m-4 3 2-2 2 2" />
                      </svg>
                    </span>
                    <span className="lesson-resource-copy">
                      <strong>{resource.title}</strong>
                      {resource.description ? <span>{resource.description}</span> : null}
                    </span>
                    <svg className="lesson-resource-external" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M14 4h6v6m0-6-9 9" />
                      <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {!overview && keyPoints.length === 0 && !proTip && resources.length === 0 ? (
          <p className="lesson-empty-content">Lesson content has not been added yet.</p>
        ) : null}
      </div>

      <div
        className="lesson-tab-panel lesson-notes-panel"
        id="lesson-notes-panel"
        role="tabpanel"
        aria-labelledby="lesson-notes-tab"
        tabIndex={0}
        hidden={activeTab !== "notes"}
      >
        {notes.length > 0 ? (
          notes.map((note, index) => <p key={index}>{note}</p>)
        ) : (
          <p className="lesson-empty-content">No notes have been added yet.</p>
        )}
      </div>
    </section>
  );
}
