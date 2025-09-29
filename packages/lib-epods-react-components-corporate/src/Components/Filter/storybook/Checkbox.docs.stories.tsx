import React from 'react';
import { getMockItems } from '../helpers/mockData';
import { Filter, useFilter } from '../index';

export default {
  title: 'Forms/Filter/Variants',
  component: Filter,
};

export const Checkbox = () => {
  const { items, toggleItem, selectAll, resetFilter, hasSelections, toggleSubItems } = useFilter(
    getMockItems('multi-level')
  );

  return (
    <Filter
      items={items}
      type="multi-level"
      onItemSelect={({ item: { id } }) => toggleItem(id)}
      onResetFilter={resetFilter}
      onSelectAll={selectAll}
      disableActionButtons={{
        resetButton: !hasSelections,
      }}
      parentCheckboxHandler={(_, receivedItem) => toggleSubItems(receivedItem.id)}
    />
  );
};
