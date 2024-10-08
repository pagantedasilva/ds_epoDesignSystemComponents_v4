import React from 'react';

import { DropdownButton } from '..';
import { Badge } from '../../Badge';

export default {
  title: 'Basics/DropdownButton/Theme and layout/Icons',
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

export const Icons = () => {
  return (
    <DropdownButton
      icon="mode_edit"
      aria-label="edit"
      theme="secondary"
      styleListContainer={{
        width: '300px',
      }}
      onItemSelect={(item: any) => console.log('selected item', item)}
      items={[
        {
          label: 'Item One',
          icon: 'mode_edit',
          colorIcon: 'var(--epods--color-signal-error-text)',
          after: <Badge className="ml-s">4</Badge>,
        },
        {
          label: 'Item Two Item Two Item Two Item Two Item Two',
          icon: 'search',
          after: <Badge className="ml-s">4</Badge>,
        },
        {
          label: <span>Item Three Item Three Item Three Item Three Item Three Item Three Item Three Item Three</span>,
          icon: false,
          after: <Badge className="ml-s">4</Badge>,
        },
        { label: 'Item Four', icon: false },
      ]}
    />
  );
};
