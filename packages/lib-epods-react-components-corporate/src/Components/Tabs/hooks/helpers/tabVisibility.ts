export const findFocusedTab = (target: EventTarget | null, tablist: HTMLElement): HTMLElement | null => {
  const tabLike = (target as HTMLElement | null)?.closest<HTMLElement>("[role='tab'], [role='button']");
  if (!tabLike || !tablist.contains(tabLike)) return null;

  let node: HTMLElement = tabLike;
  while (node.parentElement && node.parentElement !== tablist) node = node.parentElement;
  return node.parentElement === tablist ? node : null;
};

// calculates how much we should scroll if the tab is clipped
export const getScrollLeftForVisibleTab = (
  element: HTMLElement,
  container: HTMLElement,
  baseScrollLeft: number
): number => {
  const tolerance = 1;

  const dimensions = {
    elRect: element.getBoundingClientRect(),
    containerRect: container.getBoundingClientRect(),
    computedStyle: getComputedStyle(container),
  };

  const paddings = {
    left: Number.parseFloat(dimensions.computedStyle.paddingLeft) || 0,
    right: Number.parseFloat(dimensions.computedStyle.paddingRight) || 0,
  };

  const left = dimensions.elRect.left - dimensions.containerRect.left + container.scrollLeft;
  const right = left + dimensions.elRect.width;
  const visibleLeft = baseScrollLeft + paddings.left;
  const visibleRight = baseScrollLeft + container.clientWidth - paddings.right;
  const maxScrollLeft = Math.max(0, container.scrollWidth - container.clientWidth);

  if (left < visibleLeft - tolerance) {
    return Math.max(0, Math.min(left - paddings.left, maxScrollLeft));
  }

  if (right > visibleRight + tolerance) {
    return Math.max(0, Math.min(right - container.clientWidth + paddings.right, maxScrollLeft));
  }

  return baseScrollLeft;
};
