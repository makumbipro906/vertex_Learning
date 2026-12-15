import { Suspense } from "react";
import Link from "next/link";
import { getLessonsForSearch } from "@/lib/sanity/data";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

async function SearchResults({searchParams}: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const lessons = query ? await getLessonsForSearch() : [];
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = lessons.filter((lesson) => {
    const haystack = [
      lesson.title,
      lesson.notesText,
      ...lesson.keyPoints,
      lesson.courses.map((course) => course.title).join(" "),
    ].join(" ").toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });

  return (
    <>
      <header className="search-heading">
        <span className="detail-eyebrow">Search</span>
        <h1>{query ? `Results for "${query}"` : "Search your learning"}</h1>
        {query ? <p>{results.length} lesson {results.length === 1 ? "match" : "matches"}</p> : null}
      </header>
      {query ? results.length ? (
        <div className="search-results">
          {results.map((lesson) => {
            const course = lesson.courses[0];
            const courseModule = course?.modules.find((item) => item.lessonIds.includes(lesson._id));
            return (
              <article className="search-result" key={lesson._id}>
                <div>
                  {course ? <span>{course.title}</span> : null}
                  {courseModule ? <em>{courseModule.title}</em> : null}
                </div>
                <h2>{lesson.title}</h2>
                {lesson.keyPoints.length ? <p>{lesson.keyPoints.join(" · ")}</p> : <p>{lesson.notesText.slice(0, 180)}</p>}
                <Link href={`/lessons/${lesson.slug}`}>Open lesson</Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="route-state">
          <strong>No matching lessons found</strong>
          <p>Try a shorter phrase or <Link href="/">browse all courses</Link>.</p>
        </div>
      ) : (
        <form className="learning-search search-full" role="search" action="/search">
          <input name="q" aria-label="Search lessons" placeholder="Try React rendering or Docker networks..." />
          <button type="submit">Search</button>
        </form>
      )}
    </>
  );
}

export default function SearchPage(props: SearchPageProps) {
  return (
    <main className="detail-page search-page">
      <Link className="back-link" href="/">Back to courses</Link>
      <Suspense fallback={<div className="route-state" role="status">Loading search results...</div>}>
        <SearchResults {...props} />
      </Suspense>
    </main>
  );
}
