import React from 'react';

import { DropdownButton } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton/Theme and layout/Checkboxes',
  component: DropdownButton,
  argTypes: {
    theme: { table: { category: 'Theme and layout' } },
    styleListContainer: { table: { category: 'Theme and layout' } },
    icon: { table: { category: 'Theme and layout' } },
    popoverPlacement: { table: { category: 'Theme and layout' } },
    items: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    multiselect: { table: { category: 'Content' } },
    disabled: { table: { category: 'Theme and layout' } },
    onItemSelect: { table: { category: 'Events' }, action: 'onItemSelect' },
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Checkboxes = () => {
  const initialState = [
    { id: 1, label: 'Item one', checked: true },
    { id: 2, label: 'Item two', checked: true },
    { id: 3, label: 'Item three', checked: false },
    { id: 4, label: 'Item four', checked: true },
  ];
  const [items, setItems] = React.useState(initialState);
  const selectedCount = items.filter((item) => item.checked).length;
  const selectedText = `${selectedCount === 1 ? 'item' : 'items'} selected`;

  return (
    <DropdownButton
      icon="mode_edit"
      theme="tertiary"
      multiselect
      styleListContainer={{
        width: '300px',
      }}
      onItemSelect={(data: any) => {
        const { item } = data;
        setItems((prevItems) =>
          prevItems.map((localItem) =>
            localItem.id === item.id ? { ...localItem, checked: !item.checked } : localItem
          )
        );
      }}
      items={items}
    >
      <span className="sr-only">Edit</span>
      <Badge theme="grey" className="ml-xs">
        {selectedCount}
        <span className="sr-only">{selectedText}</span>
      </Badge>
    </DropdownButton>
  );
};
