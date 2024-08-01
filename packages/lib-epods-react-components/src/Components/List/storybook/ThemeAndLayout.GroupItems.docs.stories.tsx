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
  title: 'Information/List/Theme and layout/Grouped Items',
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

export const GroupedItems = () => {
  const ITEMS = {
    __ungrouped: [{ label: 'Black', color: '#000000' }],
    Blueish: [
      { label: 'AliceBlue', color: '#F0F8FF' },
      { label: 'Aqua', color: '#00FFFF' },
      { label: 'Aquamarine', color: '#7FFFD4' },
    ],
    Whiteish: [
      { label: 'AntiqueWhite', color: '#FAEBD7' },
      { label: 'Azure', color: '#F0FFFF' },
      { label: 'Beige', color: '#F5F5DC' },
    ],
  };

  return (
    <>
      <List items={ITEMS} />
    </>
  );
};
