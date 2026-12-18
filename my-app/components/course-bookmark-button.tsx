"use client";

import posthog from "posthog-js";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";

export function CourseBookmarkButton({
  courseId,
  initialSaved,
}: {
  courseId: string;
  initialSaved: boolean;
}) {
  const router = useRouter();
  const errorId = useId();
  const [saved, setSaved] = useState(initialSaved);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  async function toggleBookmark() {
    const previousSaved = saved;
    const nextSaved = !previousSaved;

    setSaved(nextSaved);
    setPending(true);
    setError(null);
    setAnnouncement("");

    try {
      const response = await fetch(`/api/bookmarks/${encodeURIComponent(courseId)}`, {
        method: nextSaved ? "PUT" : "DELETE",
      });

      if (!response.ok) {
        throw new Error("Bookmark update failed.");
      }

      setAnnouncement(nextSaved ? "Course saved." : "Course removed from saved courses.");
      posthog.capture("course_bookmark_toggled", {
        course_id: courseId,
        saved: nextSaved,
      });
      router.refresh();
    } catch (err) {
      posthog.capture("course_bookmark_failed", {
        course_id: courseId,
        attempted_action: nextSaved ? "add" : "remove",
      });
      posthog.captureException(err);
      setSaved(previousSaved);
      setError("We could not update your saved course. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="course-bookmark-wrap">
      <button
        className="course-bookmark-button"
        type="button"
        aria-pressed={saved}
        aria-describedby={error ? errorId : undefined}
        disabled={pending}
        onClick={toggleBookmark}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          {pending ? (saved ? "Saving..." : "Removing...") : saved ? "Saved" : "Bookmark"}
        </span>
      </button>
      {error ? (
        <p className="course-bookmark-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
      <span className="sr-only" aria-live="polite">{announcement}</span>
    </div>
  );
}
