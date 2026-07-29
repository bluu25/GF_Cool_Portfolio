"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export type AnalyticsEvent = "page_view" | "resume_download" | "presentation_download" | "scorm_launch";

export function trackEvent(event: AnalyticsEvent) {
  const payload = JSON.stringify({ event });
  void fetch("/api/analytics", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload,
    keepalive: true,
  });
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith("/admin")) trackEvent("page_view");
  }, [pathname]);
  return null;
}

export function TrackedLink({ event, ...props }: React.ComponentProps<"a"> & { event: AnalyticsEvent }) {
  return <a {...props} onClick={(click) => { trackEvent(event); props.onClick?.(click); }} />;
}
