import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getLessonBySlug } from "@/lib/sanity/data";

type LessonPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ start?: string }>;
};

function getEmbed(videoUrl: string, startSeconds = 0) {
  try {
    const url = new URL(videoUrl);
    if (url.hostname.includes("youtu")) {
      const id = url.pathname.startsWith("/embed/")
        ? url.pathname.split("/").pop()
        : url.searchParams.get("v") ?? url.pathname.replace("/", "");
      return id ? `https://www.youtube-nocookie.com/embed/${id}?start=${startSeconds}&rel=0` : null;
    }
    if (url.hostname.includes("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}#t=${startSeconds}s` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function portableTextToText(blocks: NonNullable<Awaited<ReturnType<typeof getLessonBySlug>>>["notes"]) {
  if (!blocks) return [];
  return blocks.flatMap((block) => {
    if (block._type !== "block" || !("children" in block)) return [];
    const text = block.children
      .filter((child) => child._type === "span")
      .map((child) => ("text" in child ? child.text : ""))
      .join("");
    return text ? [text] : [];
  });
}

async function LessonContent({
  params,
  searchParams,
}: LessonPageProps) {
  const [{ slug }, search] = await Promise.all([params, searchParams]);
  const lesson = await getLessonBySlug(slug);
  if (!lesson) notFound();

  const startSeconds = Math.max(0, Number.parseInt(search.start ?? "0", 10) || 0);
  const embedUrl = getEmbed(lesson.videoUrl, startSeconds);
  const noteText = portableTextToText(lesson.notes);
  const course = lesson.courses[0];
  const courseModule = course?.modules.find((module) => module.lessonIds.includes(lesson._id));

  return (
    <>
      <Link className="back-link" href={course ? `/courses/${course.slug}` : "/"}>{course ? `Back to ${course.title}` : "Back to courses"}</Link>
      <header className="lesson-heading">
        {courseModule ? <span>{courseModule.title}</span> : null}
        <h1>{lesson.title}</h1>
      </header>

      <section className="video-section">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="video-fallback">This lesson video cannot be embedded by the configured provider.</div>
        )}
      </section>

      <div className="lesson-columns">
        <section className="detail-section">
          <h2>Lesson notes</h2>
          {noteText.length ? noteText.map((text, index) => <p key={index}>{text}</p>) : <p>No notes have been added yet.</p>}
          {lesson.resources.length ? (
            <>
              <h2>Resources</h2>
              <div className="resource-list">
                {lesson.resources.map((resource) => (
                  <a href={resource.url} target="_blank" rel="noreferrer" key={resource._key}>
                    <strong>{resource.title}</strong>
                    {resource.description ? <span>{resource.description}</span> : null}
                  </a>
                ))}
              </div>
            </>
          ) : null}
        </section>
        <aside className="lesson-aside">
          {lesson.keyPoints.length ? (
            <>
              <h2>In this lesson</h2>
              <ul>{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </>
          ) : null}
          {lesson.proTip ? (
            <div className="pro-tip"><strong>Pro tip</strong><p>{lesson.proTip}</p></div>
          ) : null}
        </aside>
      </div>
    </>
  );
}

export default function LessonPage(props: LessonPageProps) {
  return (
    <main className="detail-page lesson-page">
      <Suspense fallback={<div className="route-state" role="status">Loading lesson...</div>}>
        <LessonContent {...props} />
      </Suspense>
    </main>
  );
}
