import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/sanity/data";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <main className="detail-page">
      <Link className="back-link" href="/">Back to courses</Link>
      <header className="detail-hero">
        <div>
          <span className="detail-eyebrow">{course.category?.title ?? "Course"}</span>
          <h1>{course.title}</h1>
          <p>{course.summary}</p>
          <div className="detail-meta">
            <span>{course.level}</span>
            <span>{course.studentCount?.toLocaleString() ?? "0"} learners</span>
            {course.instructor ? <Link href={`/instructors/${course.instructor.slug}`}>with {course.instructor.name}</Link> : null}
          </div>
        </div>
      </header>

      {course.learningOutcomes.length > 0 ? (
        <section className="detail-section">
          <h2>What you will learn</h2>
          <div className="outcome-grid">
            {course.learningOutcomes.map((outcome) => (
              <article key={outcome._key}>
                <strong>{outcome.title}</strong>
                <p>{outcome.description}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="detail-section">
        <h2>Course content</h2>
        <div className="module-list">
          {course.modules.map((module, moduleIndex) => (
            <article className="module-card" key={module._key}>
              <div className="module-heading">
                <span>Module {moduleIndex + 1}</span>
                <h3>{module.title}</h3>
              </div>
              {module.summary ? <p>{module.summary}</p> : null}
              <div className="lesson-list">
                {module.lessons.map((lesson, lessonIndex) => lesson ? (
                  <Link href={`/lessons/${lesson.slug}`} key={lesson._id}>
                    <span>Lesson {moduleIndex + 1}.{lessonIndex + 1}</span>
                    <strong>{lesson.title}</strong>
                    {lesson.isFreePreview ? <em>Free preview</em> : null}
                  </Link>
                ) : null)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
