import React, { useState } from 'react';
import { Checkbox, CheckboxProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/Checkbox',
  component: Checkbox,
  argTypes: {
    checked: { table: { disable: true } },
    disabled: { table: { category: 'Status' } },
    error: { table: { category: 'Status' } },
    isIndeterminate: { table: { category: 'Status' } },
    size: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
        defaultValue: 'default',
      },
    },
    checkboxSize: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
        defaultValue: 'default',
      },
    },
    checkmarkIcon: { table: { disable: true } },
    checkmarkIconActive: { table: { disable: true } },
    labelPlacement: { table: { disable: true } },
    children: { table: { disable: true }, defaultValue: 'Checkbox label' },
    description: {
      table: { disable: true },
      defaultValue: 'Optional text',
    },
    autoFocus: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onChange: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onMouseDown: { table: { disable: true } },
    onMouseUp: { table: { disable: true } },
    onMouseEnter: { table: { disable: true } },
    onMouseLeave: { table: { disable: true } },
    required: { table: { disable: true } },
    title: { table: { disable: true } },
    inputRef: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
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

export const PlaygroundLite = ({
  children = 'Checkbox label',
  description = 'Optional text',
  size,
  checkboxSize,
  ...args
}: CheckboxProps) => {
  const [value, setValue] = useState(false);
  return (
    <div
      className="p-m my-0"
      style={{
        width: 'fit-content',
      }}
    >
      <Checkbox
        {...args}
        aria-label="Checkbox label"
        data-attr="custom attr"
        description={description}
        checked={value}
        size={size}
        checkboxSize={checkboxSize}
        onChange={(e: any) => {
          setValue(e.target.checked);
          args.onChange && args.onChange(e);
        }}
      >
        {children}
      </Checkbox>
    </div>
  );
};
