import React from 'react';
import { CheckboxItem } from '../types';

export const useFilter = (initialItems: CheckboxItem[]) => {
  const [items, setItems] = React.useState(initialItems);

  const toggleItem = React.useCallback((itemId: string | number, type: 'multi-level' | 'radio' = 'multi-level') => {
    setItems((current) =>
      updateItemById(
        current,
        itemId,
        (item) => ({
          ...item,
          checked: !item.checked,
        }),
        type
      )
    );
  }, []);

  const selectAll = React.useCallback(() => {
    setItems((current) => setAllItemsChecked(current, true));
  }, []);

  const toggleSubItems = React.useCallback((id: string | number) => {
    setItems((current) => toggleAllSubItems(current, id));
  }, []);

  const resetFilter = React.useCallback(() => {
    setItems((current) => setAllItemsChecked(current, false));
  }, []);

  const selectedItems = React.useMemo(() => getSelectedItems(items), [items]);

  const isAllSelected = React.useMemo(() => areAllItemsSelected(items), [items]);

  const hasSelections = React.useMemo(() => selectedItems.length > 0, [selectedItems]);

  return {
    items,
    selectedItems,
    toggleItem,
    toggleSubItems,
    selectAll,
    resetFilter,
    isAllSelected,
    hasSelections,
  };
};

// Helper functions
const updateItemById = (
  items: CheckboxItem[],
  id: string | number,
  updater: (item: CheckboxItem) => CheckboxItem,
  type: 'multi-level' | 'radio'
): CheckboxItem[] => {
  if (type === 'radio') {
    return items.map((item) => ({
      ...item,
      checked: item.id === id,
    }));
  }

  return items.map((item) => {
    if (item.subItems) {
      const updatedSubItems = updateItemById(item.subItems, id, updater, type);
      if (updatedSubItems !== item.subItems) {
        return { ...item, subItems: updatedSubItems };
      }
    }

    if (item.id === id) {
      return updater(item);
    }

    return item;
  });
};

const setAllItemsChecked = (items: CheckboxItem[], checked: boolean): CheckboxItem[] => {
  return items.map((item) => ({
    ...item,
    checked,
    subItems: item.subItems ? setAllItemsChecked(item.subItems, checked) : undefined,
  }));
};

const toggleAllSubItems = (items: CheckboxItem[], id: string | number): CheckboxItem[] => {
  return items.map((item) => {
    return item.id === id
      ? {
          ...item,
          subItems: item.subItems
            ? setAllItemsChecked(item.subItems, !(getSelectedItems(item.subItems).length > 0))
            : undefined,
        }
      : item;
  });
};

const getSelectedItems = (items: CheckboxItem[]): CheckboxItem[] => {
  const selected: CheckboxItem[] = [];

  items.forEach((item) => {
    if (item.checked && !item.subItems) {
      selected.push(item);
    }
    if (item.subItems) {
      selected.push(...getSelectedItems(item.subItems));
    }
  });

  return selected;
};

const areAllItemsSelected = (items: CheckboxItem[]): boolean => {
  return items.every((item) => {
    if (item.subItems) {
      return areAllItemsSelected(item.subItems);
    }
    return item.checked;
  });
};
