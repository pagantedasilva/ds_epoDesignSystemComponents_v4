import React from 'react';
import { Filter, useFilter } from '../index';
import { FilterProps } from '../types';
import { argTypes } from './config/argTypes';
import { getMockItems } from '../helpers/mockData';

export default {
  title: 'Forms/Filter',
  component: Filter,
  argTypes,
};

export const PlaygroundLite = (props: FilterProps) => {
  const initialItems = getMockItems(props.type);
  const { items, toggleItem, selectAll, resetFilter, hasSelections, toggleSubItems } = useFilter(initialItems);
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div
      style={{
        minHeight: '400px',
      }}
    >
      <Filter
        {...props}
        items={items}
        onItemSelect={({ item: { id } }) => toggleItem(id, props.type)}
        onResetFilter={resetFilter}
        onSelectAll={selectAll}
        disableActionButtons={{
          resetButton: !hasSelections,
        }}
        onSaveFilter={() => setIsOpen(false)}
        popoverProps={{
          onClick: () => setIsOpen(!isOpen),
          isOpen,
          onClickOutside: () => setIsOpen(false),
        }}
        {...(props.type === 'multi-level' && {
          parentCheckboxHandler: (_, receivedItem) => toggleSubItems(receivedItem.id),
        })}
      />
    </div>
  );
};
