import React, { useState } from 'react';
import { FormControl } from '../../../Form-control';
import { Select } from '../../index';
import { ISmartProps } from '../../types';

import { useStyletron } from '../../../../Themes';
import { Value } from '../../types';

export default {
  title: 'Forms/Select/Variants',
  component: Select,
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Filter = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'AntiqueWhite', id: '#FAEBD7' },
  ]);
  return (
    <div style={{ width: '400px', height: '260px' }}>
      <Select
        options={[
          { label: 'AliceBlue', id: '#F0F8FF' },
          { label: 'AntiqueWhite', id: '#FAEBD7' },
          { label: 'Aqua', id: '#00FFFF' },
          { label: 'Aquamarine', id: '#7FFFD4' },
          { label: 'Azure', id: '#F0FFFF' },
          { label: 'Beige', id: '#F5F5DC' },
        ]}
        value={value}
        multi
        type={'search'}
        placeholder="Select color"
        onChange={(params) => setValue(params.value)}
      />
    </div>
  );
};
const options = [
  { label: 'AntiqueWhite', id: '#FAEBD7' },
  { label: 'Aqua', id: '#00FFFF' },
  { label: 'Aquamarine', id: '#7FFFD4' },
  { label: 'Azure', id: '#F0FFFF' },
  { label: 'Beige', id: '#F5F5DC' },
];

export const MultiSearch = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  return (
    <div style={{ width: '400px', height: '260px' }}>
      <FormControl label="Select multi-select with tags">
        <Select
          id="epo-select-97586"
          name="epo-select-97586"
          multi
          placeholder="Placeholder..."
          creatable
          type="search"
          value={value}
          onChange={(params) => setValue(params.value)}
          options={[
            { label: 'AntiqueWhite', id: '#FAEBD7' },
            { label: 'Aqua', id: '#00FFFF' },
            { label: 'Aquamarine', id: '#7FFFD4' },
            { label: 'Azure', id: '#F0FFFF' },
            { label: 'Beige', id: '#F5F5DC' },
          ]}
        />
      </FormControl>
    </div>
  );
};

export const CustomWidthItemList = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  const [css] = useStyletron();
  return (
    <div style={{ width: '400px', height: '260px' }}>
      <FormControl
        caption="Optional help text"
        label={
          <>
            Select example <span className="regular">(optional)</span>
          </>
        }
      >
        <Select
          ControlContainerStyle={{ width: '200px' }}
          className={css({ width: '300px' })}
          id="epo-select-97586"
          value={value}
          onChange={(params) => setValue(params.value)}
          options={options}
          {...args}
        ></Select>
      </FormControl>
    </div>
  );
};
