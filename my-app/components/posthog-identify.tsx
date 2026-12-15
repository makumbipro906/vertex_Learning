"use client";

import { useUser } from "@clerk/nextjs";
import posthog from "posthog-js";
import { useEffect, useRef } from "react";

// Keeps the PostHog identity in sync with the Clerk session.
export function PostHogIdentify() {
  const { isLoaded, isSignedIn, user } = useUser();
  const identifiedRef = useRef(false);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn && user) {
      // Stable Clerk user id as the distinct id; PII goes on the person, not on events.
      posthog.identify(user.id, {
        email: user.primaryEmailAddress?.emailAddress,
        name: user.fullName ?? undefined,
        username: user.username ?? undefined,
      });
      identifiedRef.current = true;
    } else if (identifiedRef.current) {
      // Transition out of an identified session (sign out).
      posthog.reset();
      identifiedRef.current = false;
    }
  }, [isLoaded, isSignedIn, user]);

  return null;
}
