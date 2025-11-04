import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { List } from '../../List';

export default {
  title: 'Basics/Iconography/Patterns/No Icon On Lists',
  component: List,
  parameters: {
    //epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const NoIconOnLists = () => {
  return (
    <List
      styleListContainer={{
        width: '300px',
        boxShadow: '0 0 0 transparent',
      }}
      onItemSelect={(item: any) => console.log('selected item', item)}
      items={[
        { label: 'Item One', icon: 'mode_edit' },
        { label: 'Item Two', icon: 'search' },
        { label: 'Item Three', icon: false },
        { label: 'Item Four', icon: false },
      ]}
    />
  );
};
