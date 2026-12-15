import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getInstructorBySlug } from "@/lib/sanity/data";

type InstructorPageProps = {
  params: Promise<{ slug: string }>;
};

async function InstructorContent({params}: InstructorPageProps) {
  const { slug } = await params;
  const instructor = await getInstructorBySlug(slug);
  if (!instructor) notFound();

  const photoUrl = instructor.photo?.asset?.url;
  const bio = instructor.bio?.flatMap((block) => {
    if (block._type !== "block" || !("children" in block)) return [];
    return [block.children
      .filter((child) => child._type === "span")
      .map((child) => ("text" in child ? child.text : ""))
      .join("")];
  }).filter(Boolean) ?? [];

  return (
    <>
      <Link className="back-link" href="/">Back to courses</Link>
      <header className="instructor-header">
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl} alt={instructor.photo?.alt ?? instructor.name} />
        ) : null}
        <div>
          <span className="detail-eyebrow">Instructor</span>
          <h1>{instructor.name}</h1>
          <div className="expertise">{instructor.expertise.map((item) => <span key={item}>{item}</span>)}</div>
          {bio.map((text, index) => <p key={index}>{text}</p>)}
        </div>
      </header>
      {instructor.courses.length ? (
        <section className="detail-section">
          <h2>Courses</h2>
          <div className="simple-course-grid">
            {instructor.courses.map((course) => (
              <Link href={`/courses/${course.slug}`} key={course._id}>{course.title}</Link>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

export default function InstructorPage(props: InstructorPageProps) {
  return (
    <main className="detail-page">
      <Suspense fallback={<div className="route-state" role="status">Loading instructor...</div>}>
        <InstructorContent {...props} />
      </Suspense>
    </main>
  );
}
