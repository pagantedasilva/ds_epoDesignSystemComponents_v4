import React from 'react';
import { ArrayItemsT, TItem } from '../../../../Dropdown-button/types';

/**
 * Helper hook for managing the state of the selected items.
 * @param initialItems - The initial items for the dropdown.
 * @returns Helpers and derived state for reading and updating the item selection.
 */
export const useDropdownItems = (initialItems: ArrayItemsT) => {
  const [items, setItems] = React.useState(initialItems);

  /**
   * Selects a single item from the array and clears any previous selection.
   * Useful for single selections in the filter button.
   */
  const selectSingleItem = (selectedItem: TItem) =>
    setItems((prev) =>
      prev.map((item) => (item.id === selectedItem.id ? { ...item, checked: true } : { ...item, checked: false }))
    );

  /**
   * Toggles the selection for one item while preserving the state of the others.
   * Useful for multi-selections (checkboxes) in the filter button.
   * Sets a timestamp each time an item is selected to track the selection order.
   */
  const toggleItem = (selectedItem: TItem) => {
    const getTimeStamp = (item: TItem) => {
      const nextState = { isChecked: !item.checked };
      const newTimeStamp = new Date().getTime();

      return { timestamp: nextState.isChecked ? newTimeStamp : null };
    };

    setItems((prev) =>
      prev.map((item) =>
        item.id === selectedItem.id ? { ...item, checked: !item.checked, ...getTimeStamp(item) } : item
      )
    );
  };

  /**
   * Toggles the selection for all available items.
   * Useful for `Select all` button in the multi-select filter button.
   */
  const selectAllItems = () => setItems((prev) => prev.map((item) => ({ ...item, checked: true })));

  /**
   * Resets the selection state for all available items.
   * Useful for unchecking `Select all` checkbox or for the `Clear all` button in the multi-select filter button.
   */
  const resetItems = () => setItems((prev) => prev.map((item) => ({ ...item, checked: false })));

  /**
   * Returns all selected items sorted ascending by the order in which they were selected.
   * Useful for conditional `Badge` component rendering.
   */
  const selectedItems = React.useMemo(
    () => items.filter((item) => item.checked).sort((a, b) => a?.timestamp - b?.timestamp),
    [items]
  );

  /**
   * Returns whether all items are selected.
   */
  const areAllSelected = items.length > 0 && selectedItems.length === items.length;

  /**
   * Returns whether some items are selected.
   * Useful for the `Select all` checkbox to render the indeterminate state.
   */
  const isIndeterminate = selectedItems.length > 0 && !areAllSelected;

  return {
    items,
    selectSingleItem,
    toggleItem,
    selectAllItems,
    resetItems,
    selectedItems,
    areAllSelected,
    isIndeterminate,
  };
};
