"use client";

import posthog from "posthog-js";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    <main className="detail-page">
      <div className="route-state">
        <strong>Something went wrong</strong>
        <p>{error.message}</p>
        <button className="explore-button" type="button" onClick={reset}>Try again</button>
      </div>
    </main>
  );
}
