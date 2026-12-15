import { auth } from "@clerk/nextjs/server";
import { after } from "next/server";
import { addCourseBookmark, removeCourseBookmark } from "@/lib/bookmarks";
import { getPublishedCourseById } from "@/lib/sanity/data";
import { getPostHogClient } from "@/lib/posthog-server";
import { emitPostHogLog, flushPostHogLogs } from "@/lib/posthog-logs";

type RouteContext = {
  params: Promise<{courseId: string}>;
};

async function updateBookmark(
  courseId: string,
  action: "add" | "remove",
): Promise<Response> {
  let userId: string | null = null;
  try {
    ({userId} = await auth());
    if (!userId) {
      return Response.json({error: "Unauthorized"}, {status: 401});
    }

    if (action === "add") {
      const course = await getPublishedCourseById(courseId);
      if (!course) {
        return Response.json({error: "Course not found"}, {status: 404});
      }
      await addCourseBookmark(userId, courseId);
    } else {
      await removeCourseBookmark(userId, courseId);
    }

    const posthog = getPostHogClient();
    posthog?.capture({
      distinctId: userId,
      event: "course_bookmark_updated",
      properties: {
        course_id: courseId,
        action,
        source: "api",
      },
    });
    await posthog?.flush().catch(() => {});

    emitPostHogLog("info", "Course bookmark updated", {
      posthogDistinctId: userId,
      course_id: courseId,
      action,
    });
    after(flushPostHogLogs);

    return new Response(null, {status: 204});
  } catch (error) {
    const posthog = getPostHogClient();
    if (posthog) {
      posthog.captureException(error, {
        distinctId: userId ?? undefined,
        properties: {
          course_id: courseId,
          action,
        },
      });
      await posthog.flush().catch(() => {});
    }
    console.error(
      "Course bookmark update failed",
      error instanceof Error ? error.name : "UnknownError",
    );
    emitPostHogLog("error", "Course bookmark update failed", {
      ...(userId ? {posthogDistinctId: userId} : {}),
      course_id: courseId,
      action,
      error_name: error instanceof Error ? error.name : "UnknownError",
    });
    after(flushPostHogLogs);
    return Response.json(
      {error: "Unable to update this bookmark. Please try again."},
      {status: 500},
    );
  }
}

export async function PUT(
  _request: Request,
  {params}: RouteContext,
): Promise<Response> {
  const {courseId} = await params;
  return updateBookmark(courseId, "add");
}

export async function DELETE(
  _request: Request,
  {params}: RouteContext,
): Promise<Response> {
  const {courseId} = await params;
  return updateBookmark(courseId, "remove");
}
