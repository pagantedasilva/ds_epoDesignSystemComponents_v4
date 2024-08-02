import React from 'react';

import { DropdownButton, DropdownButtonProps } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton/Patterns/Filter',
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

export const Filter = () => {
  const [items, setItems] = React.useState(4);
  const childRef = React.useRef();

  const handleUpdateItems = (count: number) => {
    console.log('items count: ', count);
    setItems(count);
  };
  return (
    <DropdownButton
      theme="tertiary"
      ref={childRef}
      styleListContainer={{
        width: '350px',
      }}
      nestedComponent={
        <div className="p-s">
          <DialogLogicBody
            updateItemsCount={(data: number) => {
              handleUpdateItems(data);
            }}
            handleClose={() => childRef?.current?.setClose()}
          />
        </div>
      }
    >
      {items} of 10
    </DropdownButton>
  );
};
