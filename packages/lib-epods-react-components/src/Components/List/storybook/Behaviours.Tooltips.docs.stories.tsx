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
  title: 'Information/List/Behaviours/Tooltips',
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

export const Tooltips = () => {
  return (
    <>
      <List
        items={[
          { label: 'Item one', tooltip: 'Tooltip text one' },
          { separator: true, disabled: true },
          { label: 'Item two', tooltip: 'Tooltip text two' },
          { label: 'Item three', tooltip: 'Tooltip text three' },
          { label: 'Item four', tooltip: 'Tooltip text  four' },
        ]}
      />
    </>
  );
};
