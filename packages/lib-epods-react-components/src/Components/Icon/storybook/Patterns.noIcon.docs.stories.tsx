import * as React from 'react';

import { StatefulMenu } from 'baseui/menu';
import { List } from '../../List';
import { ISmartProps, TItem } from '../types';
import { MIcon } from '../../Icon';
import { Feedback } from '../../Feedback';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Basics/Iconography/Patterns/No Icon On Lists',
  component: List,
  argTypes: {
    exampleItems: {
      table: { category: 'Non-properties' },
      control: {
        type: 'select',
      },
      name: 'Examples',
      options: [
        'Basic list',
        'Disabled items',
        'Icons',
        'Some icons',
        'Checkboxes (works with multiselect property)',
        'Grouped',
        'Nested',
      ],
    },
    multiselect: { table: { category: 'Control' }, control: { type: 'boolean' } },
    disabled: { table: { disable: true }, control: { type: 'boolean' } },
    theme: { table: { disable: true }, control: { type: 'boolean' } },
    onItemSelect: { table: { disable: true }, control: { type: 'boolean' } },
    items: { table: { disable: true }, control: { type: 'boolean' } },
    renderAll: { table: { disable: true }, control: { type: 'boolean' } },
    styleListContainer: { table: { disable: true }, control: { type: 'boolean' } },
  },
  parameters: {
    //epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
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
};`,
      },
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
