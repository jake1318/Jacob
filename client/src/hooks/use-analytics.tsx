import { useEffect, useRef } from "react";
import { analytics } from "@/lib/analytics";

export function usePageViewTracking() {
  useEffect(() => {
    analytics.trackPageView();
  }, []);
}

export function useSectionTracking(sectionId: string) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    elementRef.current = element;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            analytics.trackSectionView(sectionId);
          } else {
            analytics.trackSectionExit(sectionId);
          }
        });
      },
      { threshold: 0.5 }
    );

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current && elementRef.current) {
        observerRef.current.unobserve(elementRef.current);
      }
    };
  }, [sectionId]);
}
