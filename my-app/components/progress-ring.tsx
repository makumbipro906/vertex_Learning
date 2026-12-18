"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "vertex-progress-by-course";

function readCompletedLessonIds(courseId: string): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, string[]>;
    return Array.isArray(stored[courseId]) ? stored[courseId] : [];
  } catch {
    return [];
  }
}

export function ProgressRing({
  courseId,
  lessonIds,
  size = 52,
  label = "Progress",
}: {
  courseId: string;
  lessonIds?: string[];
  size?: number;
  label?: string;
}) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const refresh = () => setCompletedIds(readCompletedLessonIds(courseId));
    refresh();
    window.addEventListener("vertex-progress-updated", refresh);
    return () => window.removeEventListener("vertex-progress-updated", refresh);
  }, [courseId]);

  const relevantIds = lessonIds?.filter(Boolean) ?? [];
  const total = relevantIds.length;
  const completed = total
    ? relevantIds.filter((lessonId) => completedIds.includes(lessonId)).length
    : completedIds.length;
  const percentage = total ? Math.round((completed / total) * 100) : 0;
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="progress-ring"
      style={{width: size, height: size}}
      role="progressbar"
      aria-label={`${label}: ${percentage} percent`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle className="progress-ring-track" cx="22" cy="22" r={radius} />
        <circle
          className="progress-ring-value"
          cx="22"
          cy="22"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span>{percentage}%</span>
    </div>
  );
}

export function LessonProgressTracker({
  courseId,
  lessonId,
}: {
  courseId: string;
  lessonId: string;
}) {
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, string[]>;
      const completed = Array.isArray(stored[courseId]) ? stored[courseId] : [];
      if (!completed.includes(lessonId)) {
        stored[courseId] = [...completed, lessonId];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
        window.dispatchEvent(new Event("vertex-progress-updated"));
      }
    } catch {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({[courseId]: [lessonId]}));
      window.dispatchEvent(new Event("vertex-progress-updated"));
    }
  }, [courseId, lessonId]);

  return null;
}
