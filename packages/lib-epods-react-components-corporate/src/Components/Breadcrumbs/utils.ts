import {
  prepareWithSegments,
  LayoutCursor,
  measureNaturalWidth,
  layoutNextLineRange,
  materializeLineRange,
} from '@chenglou/pretext';

let cachedFontFamily: string | null = null;
let cachedFontSize: string | null = null;
let cachedFontString: string | null = null;

const getFontMetrics = (element?: Element): string => {
  if (!cachedFontString) {
    const root = element || document.documentElement;
    cachedFontFamily = getComputedStyle(root).getPropertyValue('font-family').trim() || 'opensans-bold'; // last crumb has bold font
    cachedFontSize = getComputedStyle(root).getPropertyValue('--epods--font-size-p').trim() || '12px';
    cachedFontString = `${cachedFontSize} ${cachedFontFamily}`;
  }
  return cachedFontString;
};

export const measureTextWidth = (text: string, element?: Element): number => {
  const fontString = getFontMetrics(element);
  const prep = prepareWithSegments(text, fontString);
  return measureNaturalWidth(prep);
};

export const truncateLastCrumb = (
  label: string,
  lastCrumbMaxWidth: { maxWidth: number; containerWidth: number },
  parentElement?: Element
): string | undefined => {
  const { maxWidth, containerWidth } = lastCrumbMaxWidth;
  let crumbMaxWidth = maxWidth;

  if (maxWidth > containerWidth || maxWidth < 0) {
    crumbMaxWidth = containerWidth;
  }

  if (crumbMaxWidth <= 0) {
    return label;
  }

  const ELLIPSIS = '\u2026';
  const fontString = getFontMetrics(parentElement);

  // prepare text for layout calculations (once)
  const prepared = prepareWithSegments(label, fontString);

  // check if we need truncation at all
  const naturalWidth = measureNaturalWidth(prepared);
  if (naturalWidth <= crumbMaxWidth) {
    return label;
  }

  const ellipsisWidth: number = measureTextWidth(ELLIPSIS);

  let maxTitleWidth = crumbMaxWidth - ellipsisWidth;
  // no space even for ellipsis, calculate against container width
  if (maxTitleWidth < ellipsisWidth + prepared.lineEndFitAdvances[0]) {
    maxTitleWidth = containerWidth;
  }

  const start: LayoutCursor = { segmentIndex: 0, graphemeIndex: 0 };
  // can we fit the text in one line? if so, return the original label
  const lineRange = layoutNextLineRange(prepared, start, maxTitleWidth);
  if (!lineRange) {
    return label;
  }

  const line = materializeLineRange(prepared, lineRange);
  return line.text.trim() + ELLIPSIS;
};

// clear cache on font change
export const clearFontCache = () => {
  cachedFontFamily = null;
  cachedFontSize = null;
  cachedFontString = null;
};

export const calculateExistingLastCrumbMaxWidth = (existingItems, breadcrumbsContainer: number) => {
  if (!existingItems || existingItems.length === 0) {
    return null;
  }
  let currentLineWidth = 0;
  let lastTop = existingItems[0].offsetTop;
  // sum up items widths, resetting when we detect a new line
  for (let i = 0; i < existingItems.length - 1; i++) {
    const item = existingItems[i];
    if (item.offsetTop > lastTop) {
      currentLineWidth = item.clientWidth;
      lastTop = item.offsetTop;
    } else {
      currentLineWidth += item.clientWidth;
    }
  }
  return breadcrumbsContainer - currentLineWidth;
};

export const createBreadcrumbObserver = (list, breadcrumbsContainer, setLastCrumbMaxWidth) => {
  const observer = new MutationObserver(() => {
    const newlyAddedItems = list.querySelectorAll('li');
    const itemsCount = newlyAddedItems.length;

    if (itemsCount > 0) {
      const maxW = newlyAddedItems[itemsCount - 1].clientWidth;
      const windowWidth = window.innerWidth;

      setLastCrumbMaxWidth((prev) => {
        if (prev?.windowWidth === windowWidth && prev.itemsLength === newlyAddedItems?.length) {
          if (maxW >= prev.maxWidth) {
            return prev; // returns exact same object reference to avoid unnecessary re-render
          }
        }
        // otherwise, accept the new measurement
        return {
          maxWidth: maxW,
          containerWidth: breadcrumbsContainer,
          itemsLength: itemsCount,
          windowWidth,
        };
      });

      observer.disconnect();
    }
  });

  return observer;
};
