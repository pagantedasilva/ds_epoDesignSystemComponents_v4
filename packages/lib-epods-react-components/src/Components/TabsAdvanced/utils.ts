import { ITabItem, ITabPopoverOption } from './types';

/**
 * This function does the same as the following code:
 *   const oldIndex = items.findIndex((item) => item.id === activeId);
 *   const newIndex = items.findIndex((item) => item.id === overId);
 * But it uses native JS loop operator for performance improvement
 */
export function findIndexes(items: any[], activeId: any, overId: any): { oldIndex: number; newIndex: number } {
  let oldIndex = -1;
  let newIndex = -1;

  if (items) {
    for (let i = 0; i < items.length; i++) {
      if (items[i].id === activeId) {
        oldIndex = i;
      }
      if (items[i].id === overId) {
        newIndex = i;
      }
      if (oldIndex !== -1 && newIndex !== -1) {
        break;
      }
    }
  }

  return { oldIndex, newIndex };
}

/**
 * This function does the same as the following code:
 *   const activeItem = items.find((item) => (item.id === activeDndId))
 *   const activeItemIndex = items.indexOf(activeDndId)
 * But it uses native JS loop operator for performance improvement
 */
export function findActiveItemAndIndex(items: any[], activeDndId: any): { activeItem: any; activeItemIndex: number } {
  let activeItem = null;
  let activeItemIndex = -1;

  if (items) {
    for (let i = 0; i < items.length; i++) {
      if (items[i].id === activeDndId) {
        activeItem = items[i];
        activeItemIndex = i;
        break;
      }
    }
  }

  return { activeItem, activeItemIndex };
}

export const getProcessedOptions = (
  item: ITabItem,
  showOptions: boolean | undefined,
  options: ITabPopoverOption[] | undefined
) => {
  if (!showOptions) return undefined;

  const prependOptions = item.prependPopoverOptions
    ? [...item.prependPopoverOptions, { separator: true, disabled: true }]
    : [];
  const defaultOptions = options ?? [];
  const appendOptions = item.appendPopoverOptions
    ? [{ separator: true, disabled: true }, ...item.appendPopoverOptions]
    : [];

  return [...prependOptions, ...defaultOptions, ...appendOptions];
};
