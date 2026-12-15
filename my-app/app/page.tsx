import Link from "next/link";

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

const courses = [
  {
    icon: "next",
    title: "Next.js for Production",
    description: "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    modules: "12 modules",
  },
  {
    icon: "docker",
    title: "Docker Essentials",
    description: "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    modules: "8 modules",
  },
  {
    icon: "ts",
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    modules: "10 modules",
  },
];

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
          <div className="avatar" aria-label="Profile">
            <svg viewBox="0 0 64 64" role="img" aria-label="Profile avatar">
              <rect width="64" height="64" rx="32" fill="#f4d9cb" />
              <path d="M14 64c2-13 10-20 18-20s16 7 18 20" fill="#20252f" />
              <ellipse cx="32" cy="28" rx="13" ry="16" fill="#d9a486" />
              <path d="M19 28C18 16 24 9 33 9c10 0 15 7 14 17-4-1-8-5-10-9-3 6-9 9-18 11Z" fill="#28201f" />
              <path d="M25 29c1 1 3 1 4 0M36 29c1 1 3 1 4 0" stroke="#5d3d32" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M29 35c2 2 5 2 7 0" fill="none" stroke="#9a5d50" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M13 64c2-10 7-16 13-19l6 7 6-7c7 3 12 9 13 19" fill="#30343d" />
            </svg>
          </div>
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

      <form className="learning-search" role="search">
        <Icon name="search" size={30} />
        <input
          aria-label="Ask about your learning"
          placeholder="Ask anything about your learning..."
        />
        <button type="button" aria-label="Search shortcut">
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

        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.title}>
              <div className="course-icon" aria-hidden="true">
                {course.icon === "next" && <span className="next-logo">N</span>}
                {course.icon === "docker" && (
                  <svg className="docker-logo" viewBox="0 0 88 64">
                    <path d="M5 36c5 14 16 21 31 21 20 0 32-9 38-25h-9c-1-7-5-12-12-15 1 7-2 12-7 15H5Z" fill="#48a8d8" stroke="#111" strokeWidth="2" />
                    <g fill="#48a8d8" stroke="#111" strokeWidth="1.5">
                      <rect x="13" y="26" width="8" height="8" /><rect x="23" y="26" width="8" height="8" />
                      <rect x="33" y="26" width="8" height="8" /><rect x="43" y="26" width="8" height="8" />
                      <rect x="23" y="16" width="8" height="8" /><rect x="33" y="16" width="8" height="8" />
                      <rect x="43" y="16" width="8" height="8" /><rect x="33" y="6" width="8" height="8" />
                    </g>
                    <path d="M77 30c4 0 7 3 7 7" fill="none" stroke="#111" strokeWidth="2" />
                  </svg>
                )}
                {course.icon === "ts" && <span className="ts-logo">TS</span>}
              </div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-meta">
                <span className="level">
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <rect x="2" y="12" width="2" height="4" rx="1" fill="currentColor" />
                    <rect x="7" y="8" width="2" height="8" rx="1" fill="currentColor" />
                    <rect x="12" y="4" width="2" height="12" rx="1" fill="currentColor" />
                  </svg>
                  {course.level}
                </span>
                <span className="duration">
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M9 5v4l3 2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                  {course.duration}
                </span>
                <span className="modules">
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <rect x="4" y="2.5" width="10" height="13" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M7 6h4M7 9h4" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  {course.modules}
                </span>
              </div>
            </article>
          ))}
        </div>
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
