"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps a section off phones entirely: the content is never painted below the
 * `sm` breakpoint, and the viewer is sent back to the home page.
 *
 * Two layers, because either alone leaves a gap. The CSS hides the subtree on
 * the very first paint, before any JavaScript runs, so nothing flashes on a
 * phone; the redirect is what makes the URL itself unusable rather than merely
 * blank. `sm:contents` rather than `sm:block` so the wrapper leaves no box of
 * its own in the layout on the desktop side.
 *
 * The breakpoint is the same 640px Tailwind `sm` the nav hides at, read through
 * matchMedia so a window dragged narrow behaves like a phone and one dragged
 * back wide recovers without a reload.
 */
export default function DesktopOnly({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 639px)");
    const check = () => {
      if (narrow.matches) router.replace("/");
    };

    check();
    narrow.addEventListener("change", check);
    return () => narrow.removeEventListener("change", check);
  }, [router]);

  return <div className="hidden sm:contents">{children}</div>;
}
