import "server-only";
import { clerkClient } from "@clerk/nextjs/server";

const BOOKMARKS_METADATA_KEY = "vertexBookmarkedCourseIds";

function isCourseIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((courseId) => typeof courseId === "string" && courseId.length > 0);
}

function parseCourseIdList(value: unknown): string[] {
  if (value === undefined) return [];
  if (!isCourseIdList(value)) {
    throw new Error("Bookmark metadata has an invalid shape.");
  }
  return [...new Set(value)];
}

async function getUserAndCourseIds(userId: string) {
  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const courseIds = parseCourseIdList(user.privateMetadata[BOOKMARKS_METADATA_KEY]);
  return {clerk, courseIds};
}

export async function getBookmarkedCourseIds(userId: string): Promise<string[]> {
  const {courseIds} = await getUserAndCourseIds(userId);
  return courseIds;
}

export async function addCourseBookmark(userId: string, courseId: string): Promise<void> {
  const {clerk, courseIds} = await getUserAndCourseIds(userId);
  if (courseIds.includes(courseId)) return;

  await clerk.users.updateUserMetadata(userId, {
    privateMetadata: {
      [BOOKMARKS_METADATA_KEY]: [...courseIds, courseId],
    },
  });
}

export async function removeCourseBookmark(userId: string, courseId: string): Promise<void> {
  const {clerk, courseIds} = await getUserAndCourseIds(userId);
  const updatedCourseIds = courseIds.filter((savedCourseId) => savedCourseId !== courseId);
  if (updatedCourseIds.length === courseIds.length) return;

  await clerk.users.updateUserMetadata(userId, {
    privateMetadata: {
      [BOOKMARKS_METADATA_KEY]: updatedCourseIds,
    },
  });
}
