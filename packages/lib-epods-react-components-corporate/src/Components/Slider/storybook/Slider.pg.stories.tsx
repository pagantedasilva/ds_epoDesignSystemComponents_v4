import React from 'react';
import { Slider } from '..';
import { SliderProps } from '../types'
// import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
// import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
  title: 'Drupal/Forms/Slider',
  component: Slider,
  argTypes: {
    range: {
      table: { category: 'Non properties' },
      defaultValue: false,
      control: { type: 'boolean' },
      name: (
        <>
          <b>{'Range'}</b>{' '}
          <small style={{ color: '#666' }}>{'Defines the value property as "[5]" or as "[5, 8]"'}</small>
        </>
      ),
    },
    kind: { table: { category: 'Theme and layout' }, options: ['circle', 'default'] },
    disabled: { table: { category: 'Theme and layout' } },
    value: {
      table: { disable: true },
      control: { type: 'boolean' },
    },
    min: {
      table: { category: 'Control' },
      defaultValue: 0,
      control: { type: 'number' },
    },
    max: {
      table: { category: 'Control' },
      defaultValue: 10,
      control: { type: 'number' },
    },
    step: {
      table: { category: 'Control' },
      defaultValue: 1,
      control: { type: 'number' },
    },
    onChange: { table: { disable: true } },
    onFinalChange: { table: { disable: true } },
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
          {/* <style>{playgroundStyles}</style> */}
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ range, ...args }: SliderProps & { range: boolean }) => {
  const [value, setValue] = React.useState(range ? [5, 8] : [5]);
  console.log({});
  return (
    <div className="p-m">
      <Slider
        {...args}
        value={value}
        onChange={({ value }) => value && setValue(value)}
        onFinalChange={({ value }) => setValue(value)}
      />
    </div>
  );
};
