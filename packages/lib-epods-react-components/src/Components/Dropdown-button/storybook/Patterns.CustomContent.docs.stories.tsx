import React from 'react';

import { DropdownButton } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton/Patterns/Custom content',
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

export const CustomContent = () => {
  const [event, setEvent] = React.useState(null);
  return (
    <DropdownButton
      icon="mode_edit"
      styleListContainer={{
        width: '300px',
      }}
      callToClose={event}
      onItemSelect={(item: any) => console.log('selected item', item)}
      nestedComponent={
        <div className="bg p-m">
          <p>Lorem ipsun ....</p>
          <Button onClick={(e) => setEvent(e)}>option 1</Button>
          <p>Lorem ipsun ....</p>
          <Button onClick={(e) => setEvent(e)}>option 2</Button>
          <p>Lorem ipsun ....</p>
          <Button onClick={(e) => setEvent(e)}>option 3</Button>
        </div>
      }
    />
  );
};
