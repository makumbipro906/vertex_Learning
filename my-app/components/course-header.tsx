import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { HeaderBookmarks } from "@/components/header-bookmarks";

export function CourseHeader() {
  return (
    <header className="topbar">
      <nav className="nav" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Vertex home">
          <svg viewBox="0 0 42 44" aria-hidden="true">
            <path d="M3 4h36L21 40 3 4Z" fill="currentColor" />
            <path d="M14 8h14l-7 15L14 8Z" fill="white" />
          </svg>
          <span>Vertex</span>
        </Link>
        <div className="nav-links">
          <Link href="/courses">Courses</Link>
          <Link href="#learning">My Learning</Link>
        </div>
      </nav>
      <div className="nav-actions">
        <button className="bell-button" type="button" aria-label="Notifications">
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </svg>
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
  );
}
