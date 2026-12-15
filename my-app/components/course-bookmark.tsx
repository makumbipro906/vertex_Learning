import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { CourseBookmarkButton } from "@/components/course-bookmark-button";
import { CourseRefreshButton } from "@/components/course-refresh-button";
import { getBookmarkedCourseIds } from "@/lib/bookmarks";

function BookmarkStateUnavailable() {
  return (
    <div className="course-bookmark-unavailable" role="alert">
      <span>Saved status is unavailable.</span>
      <CourseRefreshButton label="Retry" className="course-bookmark-retry" />
    </div>
  );
}

export async function CourseBookmark({courseId}: {courseId: string}) {
  let userId: string | null;
  try {
    ({userId} = await auth());
  } catch (error) {
    console.error(
      "Course bookmark authentication failed",
      error instanceof Error ? error.name : "UnknownError",
    );
    return <BookmarkStateUnavailable />;
  }

  if (!userId) {
    return (
      <SignInButton mode="modal">
        <button className="course-bookmark-button" type="button" aria-pressed={false}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
          <span>Bookmark</span>
        </button>
      </SignInButton>
    );
  }

  let courseIds: string[];
  try {
    courseIds = await getBookmarkedCourseIds(userId);
  } catch (error) {
    console.error(
      "Course bookmark state could not be loaded",
      error instanceof Error ? error.name : "UnknownError",
    );
    return <BookmarkStateUnavailable />;
  }

  return (
    <CourseBookmarkButton
      courseId={courseId}
      initialSaved={courseIds.includes(courseId)}
    />
  );
}
