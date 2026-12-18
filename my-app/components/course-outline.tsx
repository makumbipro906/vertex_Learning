"use client";

import Link from "next/link";
import posthog from "posthog-js";
import { useState } from "react";
import { formatDuration } from "@/lib/format-duration";
import type { CourseDetail } from "@/lib/sanity/types";
import { ProgressRing } from "@/components/progress-ring";

type CourseModule = CourseDetail["modules"][number];

function getModuleDuration(module: CourseModule) {
  return module.lessons.reduce(
    (total, lesson) => total + (lesson?.durationSeconds ?? 0),
    0,
  );
}

export function CourseOutline({
  modules,
  courseId,
}: {
  modules: CourseModule[];
  courseId: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const visibleModules = showAll ? modules : modules.slice(0, 6);

  if (modules.length === 0) {
    return (
      <p className="course-outline-empty">
        The course outline is being prepared.
      </p>
    );
  }

  return (
    <>
      <div className="course-module-list" id="course-modules">
        {visibleModules.map((module, moduleIndex) => {
          const duration = getModuleDuration(module);
          const lessons = module.lessons.filter((lesson) => lesson !== null);

          return (
            <details className="course-module" key={module._key}>
              <summary
                className="course-module-toggle"
                aria-label={`Module ${moduleIndex + 1}: ${module.title}`}
              >
                <span className="course-module-number" aria-hidden="true">
                  {moduleIndex + 1}
                </span>
                <span className="course-module-copy">
                  <span className="course-module-title">{module.title}</span>
                  {module.summary ? (
                    <span className="course-module-summary">{module.summary}</span>
                  ) : null}
                </span>
                {duration > 0 ? (
                  <span className="course-module-duration">{formatDuration(duration)}</span>
                ) : null}
                <ProgressRing
                  courseId={courseId}
                  lessonIds={lessons.map((lesson) => lesson._id)}
                  size={44}
                  label={`Module ${moduleIndex + 1} progress`}
                />
                <svg className="course-module-chevron" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              {lessons.length > 0 ? (
                <ul className="course-lesson-list">
                  {module.lessons.map((lesson, lessonIndex) => lesson ? (
                    <li key={lesson._id}>
                      <Link href={`/lessons/${lesson.slug}`}>
                        <span className="course-lesson-number">
                          Lesson {moduleIndex + 1}.{lessonIndex + 1}
                        </span>
                        <span className="course-lesson-title">{lesson.title}</span>
                        <span className="course-lesson-details">
                          {lesson.isFreePreview ? <span>Free preview</span> : null}
                          {lesson.durationSeconds > 0 ? formatDuration(lesson.durationSeconds) : null}
                        </span>
                      </Link>
                    </li>
                  ) : null)}
                </ul>
              ) : (
                <p className="course-module-empty">Lessons for this module are being prepared.</p>
              )}
            </details>
          );
        })}
      </div>
      {modules.length > 6 ? (
        <button
          className="course-show-modules"
          type="button"
          aria-expanded={showAll}
          aria-controls="course-modules"
          onClick={() => {
            if (!showAll) {
              posthog.capture("course_modules_expanded", {
                module_count: modules.length,
              });
            }
            setShowAll((current) => !current);
          }}
        >
          <span>{showAll ? "Show fewer modules" : `Show all ${modules.length} modules`}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={showAll ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
          </svg>
        </button>
      ) : null}
    </>
  );
}
