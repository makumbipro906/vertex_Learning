import Link from "next/link";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { getCourses } from "@/lib/sanity/data";
import type { CourseSummary, SanityImage } from "@/lib/sanity/types";

function Icon({
  name,
  size = 20,
}: {
  name: "bell" | "search" | "arrow";
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "bell") {
    return (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </svg>
    );
  }

  if (name === "search") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.2 4.2" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Logo() {
  return (
    <Link href="/" className="brand" aria-label="Vertex home">
      <svg viewBox="0 0 42 44" aria-hidden="true">
        <path d="M3 4h36L21 40 3 4Z" fill="currentColor" />
        <path d="M14 8h14l-7 15L14 8Z" fill="white" />
      </svg>
      <span>Vertex</span>
    </Link>
  );
}

function imageUrl(image: SanityImage) {
  return image?.asset?.url ?? null;
}

function CourseIcon({ course }: { course: CourseSummary }) {
  const title = course.title.toLowerCase();
  if (title.includes("docker")) {
    return (
      <svg className="docker-logo" viewBox="0 0 88 64" aria-hidden="true">
        <path d="M5 36c5 14 16 21 31 21 20 0 32-9 38-25h-9c-1-7-5-12-12-15 1 7-2 12-7 15H5Z" fill="#48a8d8" stroke="#111" strokeWidth="2" />
        <g fill="#48a8d8" stroke="#111" strokeWidth="1.5">
          <rect x="13" y="26" width="8" height="8" /><rect x="23" y="26" width="8" height="8" />
          <rect x="33" y="26" width="8" height="8" /><rect x="43" y="26" width="8" height="8" />
          <rect x="23" y="16" width="8" height="8" /><rect x="33" y="16" width="8" height="8" />
          <rect x="43" y="16" width="8" height="8" /><rect x="33" y="6" width="8" height="8" />
        </g>
        <path d="M77 30c4 0 7 3 7 7" fill="none" stroke="#111" strokeWidth="2" />
      </svg>
    );
  }
  if (title.includes("typescript")) {
    return <span className="ts-logo">TS</span>;
  }
  if (title.includes("next")) {
    return <span className="next-logo">N</span>;
  }
  return <span className="category-logo">{course.category?.title?.charAt(0) ?? "V"}</span>;
}

export default async function Home() {
  let courses: CourseSummary[] = [];
  let dataError: string | null = null;

  try {
    courses = await getCourses();
  } catch (error) {
    dataError = error instanceof Error ? error.message : "Sanity content is unavailable.";
  }

  return (
    <main className="home">
      <header className="topbar">
        <nav className="nav" aria-label="Main navigation">
          <Logo />
          <div className="nav-links">
            <Link href="#courses">Courses</Link>
            <Link href="#learning">My Learning</Link>
          </div>
        </nav>
        <div className="nav-actions">
          <button className="bell-button" aria-label="Notifications">
            <Icon name="bell" size={25} />
          </button>
          <Suspense fallback={<div className="auth-loading" aria-label="Loading account" />}>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="auth-button sign-in-button" type="button">Sign in</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="auth-button sign-up-button" type="button">Sign up</button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </Suspense>
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow">INTELLIGENT LEARNING</div>
        <h1>
          Search your learning
          <br />
          in plain English.
        </h1>
        <p>
          Vertex understands what you want to learn and
          <br />
          finds the exact lessons across all your courses.
        </p>
        <Link href="#courses" className="explore-button">
          Explore Courses
          <Icon name="arrow" size={22} />
        </Link>
      </section>

      <form className="learning-search" role="search" action="/search">
        <Icon name="search" size={30} />
        <input
          name="q"
          aria-label="Ask about your learning"
          placeholder="Ask anything about your learning..."
        />
        <button type="submit" aria-label="Search shortcut">
          <span>⌘</span> K
        </button>
      </form>

      <section className="courses-section" id="courses">
        <div className="courses-heading">
          <h2>All Courses</h2>
          <Link href="#courses">
            View all courses
            <Icon name="arrow" size={17} />
          </Link>
        </div>

        {dataError ? (
          <div className="content-state">
            <strong>Sanity content is not configured for the web app.</strong>
            <p>{dataError}</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="content-state">
            <strong>No courses have been published yet.</strong>
            <p>Seeded documents will appear here after the web app is connected to the private dataset.</p>
          </div>
        ) : (
          <div className="course-grid">
            {courses.map((course) => {
              const coverUrl = imageUrl(course.coverImage);
              return (
                <Link className="course-card" href={`/courses/${course.slug}`} key={course._id}>
                  <div className="course-icon" aria-hidden="true">
                    {coverUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={coverUrl} alt="" className="course-cover" />
                    ) : (
                      <CourseIcon course={course} />
                    )}
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.summary || "A practical course from the Vertex learning library."}</p>
                  <div className="course-meta">
                    <span className="level">{course.level}</span>
                    <span className="duration">{course.studentCount?.toLocaleString() ?? "0"} learners</span>
                    <span className="modules">{course.moduleCount} modules</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="new-courses">
        <div className="new-courses-copy">
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <path d="m14 3 3.2 6.5 7.2 1-5.2 5.1 1.2 7.2-6.4-3.4-6.4 3.4 1.2-7.2-5.2-5.1 7.2-1L14 3Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
          </svg>
          <span>New courses and lessons added every week.</span>
        </div>
        <div className="wave" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, index) => (
            <i key={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
