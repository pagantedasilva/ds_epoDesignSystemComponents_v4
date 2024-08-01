import React, { useState } from 'react';

import { RadioGroup, IPropTypes } from './RadioDoc';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
  title: 'Drupal/Forms/Radio-group',
  component: RadioGroup,
  argTypes: {
    disabled: { table: { category: 'Status' } },
    error: { table: { category: 'Status' } },
    required: { table: { disable: true } },
    align: { table: { category: 'Status' }, options: ['horizontal', 'vertical'] },
    children: { table: { disable: true } },
    items: { table: { disable: true } },
    value: { table: { disable: true } },
    size: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
      default: 'default',
    },
    autoFocus: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onChange: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onMouseEnter: { table: { disable: true } },
    onMouseLeave: { table: { disable: true } },
    legend: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ size, ...args }: IPropTypes) => {
  const [value, setValue] = useState('1');
  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };
  return (
    <div className="p-m">
      <div style={{ minWidth: 500 }}>
        <RadioGroup
          {...args}
          name="option"
          items={[
            {
              label: 'label 001',
              value: '1',
              description: 'A description.',
            },
            {
              label: 'label 002',
              value: '2',
              description: 'A medium description.',
            },
            {
              label: 'label 003',
              value: '3',
            },
          ]}
          value={args.value || value}
          size={size}
          onChange={radioHandler}
        ></RadioGroup>
      </div>
    </div>
  );
};
