"use client";

import * as React from "react";

// Renders `children` only once the wrapper scrolls near the viewport. Keeps
// heavy WebGL canvases from all mounting at once on low-end devices. Once
// mounted, it stays mounted (so scrolling back up doesn't re-init the scene).
export function LazyMount({
  children,
  fallback,
  rootMargin = "300px",
  className,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  rootMargin?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el) return;

    // If IntersectionObserver is unavailable, just show immediately.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shown, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {shown ? children : fallback ?? null}
    </div>
  );
}
