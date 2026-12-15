import Link from "next/link";

export default function NotFound() {
  return (
    <main className="detail-page">
      <div className="route-state">
        <strong>Page not found</strong>
        <p>The course or lesson you requested does not exist in this dataset.</p>
        <Link className="explore-button" href="/">Back to courses</Link>
      </div>
    </main>
  );
}
