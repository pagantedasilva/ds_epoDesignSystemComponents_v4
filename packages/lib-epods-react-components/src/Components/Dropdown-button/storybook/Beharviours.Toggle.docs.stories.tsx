import React from 'react';

import { DropdownButton } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton/Beharviours/Toggle',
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

export const Toggle = () => {
  const [item, setItem] = React.useState({ label: 'Item one', icon: 'mode_edit' });
  return (
    <DropdownButton
      icon={item.icon}
      theme="toggle"
      aria-label="edit"
      styleListContainer={{
        width: '220px',
      }}
      onItemSelect={(item: any) => setItem(item.item)}
      items={[
        { label: 'Item One', icon: 'mode_edit' },
        { label: 'Item Two', icon: 'search' },
        { label: 'Item Three', icon: 'home' },
        { label: 'Item Four', icon: 'apps' },
      ]}
    />
  );
};
