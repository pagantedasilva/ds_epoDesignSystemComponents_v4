import { useState, useEffect, useCallback } from 'react';

export interface UseEllipsisTooltipOptions {
  /** Enable MutationObserver to re-measure when element content changes dynamically.
   * @default false
   * */
  observeContent?: boolean;
  /** Enable deep MutationObserver tracking of nested descendants.
   * Effective only when `observeContent` is true.
   * @default false
   * */
  observeContentSubtree?: boolean;
}

function isTruncatedElement(el: HTMLElement): boolean {
  return el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;
}

export function useEllipsisTooltip<T extends HTMLElement>(options?: UseEllipsisTooltipOptions) {
  const { observeContent = false, observeContentSubtree = false } = options ?? {};
  const [element, setElement] = useState<T | null>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  const elementRef = useCallback((el: T | null) => setElement(el), []);

  useEffect(() => {
    if (!element) return;

    let rafId: number | null = null;

    const doMeasure = () => {
      rafId = null;
      const next = isTruncatedElement(element);
      setIsTruncated((prev) => (prev === next ? prev : next));
    };

    const scheduleMeasure = () => {
      if (rafId !== null) return;
      // coalesce bursts of observer callbacks into a single measurement per frame
      rafId = requestAnimationFrame(doMeasure);
    };

    scheduleMeasure();

    let resizeObserver: ResizeObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    if (typeof ResizeObserver === 'undefined') {
      // fallback for environments without ResizeObserver (less precise than element-level observing)
      window.addEventListener('resize', scheduleMeasure);
    } else {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(element);
    }

    if (observeContent && typeof MutationObserver !== 'undefined') {
      // opt-in because MutationObserver can be expensive for frequently changing subtrees
      mutationObserver = new MutationObserver(scheduleMeasure);
      mutationObserver.observe(element, {
        childList: true,
        characterData: true,
        subtree: observeContentSubtree,
      });
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', scheduleMeasure);
      }
      mutationObserver?.disconnect();
    };
  }, [element, observeContent, observeContentSubtree]);

  return { elementRef, isTruncated, tabIndex: isTruncated ? 0 : undefined };
}
