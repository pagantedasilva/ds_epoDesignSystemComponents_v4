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
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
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
        const newArrayState = items.map((localItem) => {
          if (localItem.id !== item.id) {
            return localItem;
          }

          return {
            ...localItem,
            checked: !item.checked,
          };
        });

        setItems(newArrayState);
      }}
      items={items}
    >
      <Badge theme="grey" className="ml-xs">
        {items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
      </Badge>
    </DropdownButton>
  );
};
