import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Suspense, type ReactNode } from "react";
import { getCourses } from "@/lib/sanity/data";
import { CourseCard } from "@/components/course-card";
import { HeaderBookmarks } from "@/components/header-bookmarks";
import type { CourseSummary } from "@/lib/sanity/types";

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

async function FeaturedCourses() {
  let courses: CourseSummary[];
  try {
    courses = await getCourses();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sanity content is unavailable.";
    return (
      <CoursesSection>
        <div className="content-state" role="alert">
          <strong>Courses could not be loaded.</strong>
          <p>{message}</p>
        </div>
      </CoursesSection>
    );
  }

  if (courses.length === 0) {
    return (
      <CoursesSection>
        <div className="content-state">
          <strong>No courses have been published yet.</strong>
          <p>Seeded documents will appear here after the web app is connected to the private dataset.</p>
        </div>
      </CoursesSection>
    );
  }

  return (
    <CoursesSection>
      <div className="course-grid">
        {courses.slice(0, 3).map((course) => <CourseCard course={course} key={course._id} />)}
      </div>
    </CoursesSection>
  );
}

function CoursesSection({ children }: { children: ReactNode }) {
  return (
    <section className="courses-section" id="courses">
      <div className="courses-heading">
        <h2>All Courses</h2>
        <Link href="/courses">
          View all courses
          <Icon name="arrow" size={17} />
        </Link>
      </div>
      {children}
    </section>
  );
}

function CoursesLoading() {
  return (
    <CoursesSection>
      <div className="content-state" role="status" aria-live="polite">
        <strong>Loading courses</strong>
        <p>Connecting to the Vertex learning library.</p>
      </div>
    </CoursesSection>
  );
}

export default function Home() {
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
          <Suspense fallback={<div className="header-bookmark-loading" aria-label="Loading bookmarks" />}>
            <HeaderBookmarks />
          </Suspense>
          <Suspense fallback={<div className="auth-loading" aria-label="Loading account" />}>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="account-avatar" type="button" aria-label="Sign in">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="3.2" />
                    <path d="M5.5 20c.5-3.5 2.8-5.3 6.5-5.3s6 1.8 6.5 5.3" />
                  </svg>
                </button>
              </SignInButton>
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
        <form className="learning-search" role="search" action="/search">
          <Icon name="search" size={30} />
          <input
            name="q"
            aria-label="Ask about your learning"
            placeholder="Ask anything about your learning..."
          />
          <button type="submit" aria-label="Search">
            <span>⌘</span> K
          </button>
        </form>
      </section>

      <Suspense fallback={<CoursesLoading />}>
        <FeaturedCourses />
      </Suspense>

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
