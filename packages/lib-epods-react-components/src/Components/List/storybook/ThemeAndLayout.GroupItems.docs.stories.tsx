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
