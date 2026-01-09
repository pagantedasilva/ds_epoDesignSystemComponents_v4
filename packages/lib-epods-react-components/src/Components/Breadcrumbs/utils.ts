import { MutableRefObject, RefObject } from 'react';
import { IItems } from './types';
import { OnItemSelectFn } from 'baseui/menu';

export const onClickExpand = (
  shouldFocusRef: MutableRefObject<boolean>,
  items: IItems[],
  uncollapsedItems: number,
  firstCollapsedBreadcrumbRef: RefObject<HTMLElement>,
  updateDisplayedItems: (items: IItems[]) => void
) => {
  const total = items?.length ?? 0;
  const uncollapsedCount = Math.max(0, uncollapsedItems + 1);
  const collapsedCount = total - uncollapsedItems * 2;
  if (items) {
    const updatedItems = items.map((item, i) =>
      i === total - uncollapsedCount - collapsedCount + 2 ? { ...item, ref: firstCollapsedBreadcrumbRef } : item
    );
    updateDisplayedItems(updatedItems);
  }
  shouldFocusRef.current = true;
  return false;
};

export const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, closeMenu: () => void) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    closeMenu();
  }
};

export const handleListItemKeyDown: OnItemSelectFn = (e) => {
  const { item } = e;
  if (item.href) {
    window.location = item.href;
  }
};

export const collapsedBreadcrumbsItems = (
  items: IItems[],
  shouldCollapse: boolean,
  total: number,
  uncollapsedCount: number
): {
  beforeEllipsis: IItems[];
  afterEllipsis: IItems[];
  collapsedItems: IItems[];
} => {
  const itemsBeforeEllipsis: IItems[] = !shouldCollapse ? items : items.slice(0, uncollapsedCount);
  const itemsAfterEllipsis: IItems[] = !shouldCollapse ? [] : items.slice(-uncollapsedCount);
  const collapsedItems: IItems[] = !shouldCollapse ? [] : items.slice(uncollapsedCount, total - uncollapsedCount);

  return {
    beforeEllipsis: itemsBeforeEllipsis,
    afterEllipsis: itemsAfterEllipsis,
    collapsedItems: collapsedItems,
  };
};
