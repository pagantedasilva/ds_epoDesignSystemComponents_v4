import { useCallback, useEffect, useRef } from 'react';
import { createScrollLock } from './helpers/createScrollLock';
import { findFocusedTab, getScrollLeftForVisibleTab } from './helpers/tabVisibility';

const FOCUS_RING_INSET = 4;
const TAB_NAVIGATION_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End']);

export const useVisibleTabs = ({ ref }: { ref: React.ForwardedRef<HTMLDivElement> }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tablist = containerRef.current?.querySelector<HTMLElement>("[role='tablist']");
    if (!tablist) return;

    let keyboardScrollLeft: number | null = null;
    let keyboardScrollTop = 0;

    tablist.style.scrollPaddingInline = `${FOCUS_RING_INSET}px`;
    tablist.style.scrollPaddingBlock = `${FOCUS_RING_INSET}px`;

    // The scroll has to be locked to prevent BaseWeb's internal behavior from taking over.
    const scrollLock = createScrollLock(tablist);

    // check if the tab that was focused is fully visible
    const handleFocusIn = (e: FocusEvent) => {
      const focusedItem = findFocusedTab(e.target, tablist);
      if (!focusedItem) return;

      requestAnimationFrame(() => {
        const baseScrollLeft = keyboardScrollLeft ?? tablist.scrollLeft;

        scrollLock.release();

        // if the tab is clipped, scroll to make it visible
        tablist.scrollLeft = getScrollLeftForVisibleTab(focusedItem, tablist, baseScrollLeft);
        tablist.scrollTop = keyboardScrollLeft === null ? tablist.scrollTop : keyboardScrollTop;
        keyboardScrollLeft = null;

        scrollLock.lockToCurrent();
      });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!TAB_NAVIGATION_KEYS.has(e.key)) return;

      const focusedItem = findFocusedTab(e.target, tablist);
      const tabs = Array.from(tablist.querySelectorAll<HTMLElement>("[role='tab'], [role='button']")).filter(
        (el) => el.getAttribute('aria-disabled') !== 'true' && !(el instanceof HTMLButtonElement && el.disabled)
      );

      const currentIndex = focusedItem ? tabs.findIndex((tab) => focusedItem.contains(tab)) : -1;

      if (currentIndex === -1 || !tabs.length) return;

      const getNextIndex = () => {
        let nextIndex: number;

        switch (e.key) {
          case 'Home':
            nextIndex = 0;
            break;
          case 'End':
            nextIndex = tabs.length - 1;
            break;
          default:
            nextIndex = currentIndex + (e.key === 'ArrowRight' ? 1 : -1);
        }

        return nextIndex;
      };

      e.preventDefault();
      e.stopPropagation();
      keyboardScrollLeft = tablist.scrollLeft;
      keyboardScrollTop = tablist.scrollTop;

      // focus next tab but stop native browser scroll
      tabs[(getNextIndex() + tabs.length) % tabs.length].focus({ preventScroll: true });
    };

    tablist.addEventListener('keydown', handleKeyDown, true);
    tablist.addEventListener('focusin', handleFocusIn);

    return () => {
      tablist.removeEventListener('keydown', handleKeyDown, true);
      tablist.removeEventListener('focusin', handleFocusIn);

      scrollLock.cleanup();
    };
  }, []);

  const mergedRef = useCallback(
    (el: HTMLDivElement | null) => {
      containerRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) ref.current = el;
    },
    [ref]
  );

  return { mergedRef };
};
