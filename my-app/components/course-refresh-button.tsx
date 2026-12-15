"use client";

import { useRouter } from "next/navigation";

export function CourseRefreshButton({
  label = "Try again",
  className = "course-secondary-action",
}: {
  label?: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <button className={className} type="button" onClick={() => router.refresh()}>
      {label}
    </button>
  );
}
