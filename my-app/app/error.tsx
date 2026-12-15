"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
