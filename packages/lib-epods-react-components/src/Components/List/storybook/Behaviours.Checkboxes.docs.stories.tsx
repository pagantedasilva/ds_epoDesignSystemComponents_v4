import * as React from 'react';

import { StatefulMenu } from 'baseui/menu';
import { List } from '..';
import { ISmartProps, TItem } from '../types';
import { MIcon } from '../../Icon';
import { Feedback } from '../../Feedback';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Information/List/Behaviours/Checkboxes',
  component: List,
  argTypes: {},
  parameters: {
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

export const Checkboxes = () => {
  const initialState = [
    { id: 1, label: 'Item One', checked: true },
    { id: 2, label: 'Item Two', checked: true },
    { id: 3, label: 'Item Three', checked: false },
    { id: 4, label: 'Item Four', checked: true },
  ];

  const [items, setItems] = React.useState<TItem[]>(initialState);

  return (
    <List
      styleListContainer={{
        width: '300px',
        backgroundColor: 'var(--epods--color-bg)',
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
      multiselect
    />
  );
};
