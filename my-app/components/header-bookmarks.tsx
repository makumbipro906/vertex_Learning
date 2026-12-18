import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";
import { auth as getAuth } from "@clerk/nextjs/server";
import { getBookmarkedCourseIds } from "@/lib/bookmarks";

export async function HeaderBookmarks() {
  let userId: string | null = null;
  try {
    ({userId} = await getAuth());
  } catch {
    userId = null;
  }

  if (!userId) {
    return (
      <SignInButton mode="modal">
        <button className="header-bookmark-button" type="button" aria-label="Bookmarks, 0 saved courses">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z" />
          </svg>
          <span className="header-bookmark-count">0</span>
        </button>
      </SignInButton>
    );
  }

  let count = 0;
  try {
    count = (await getBookmarkedCourseIds(userId)).length;
  } catch {
    count = 0;
  }

  return (
    <Link
      className="header-bookmark-button"
      href="/bookmarks"
      aria-label={`Bookmarks, ${count} saved ${count === 1 ? "course" : "courses"}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z" />
      </svg>
      <span className="header-bookmark-count">{count}</span>
    </Link>
  );
}
