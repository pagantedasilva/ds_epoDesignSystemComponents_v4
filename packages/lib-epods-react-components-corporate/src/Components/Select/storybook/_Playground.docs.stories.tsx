import React from 'react';
import { Select } from '..';
import { SelectProps } from '../types';
import { FormControl } from '../../FormControl';
import { argTypes } from './config/argTypes';
import { Value } from '..';

export default {
  title: 'Forms/Select',
  component: Select,
  argTypes,
};

export const Playground = ({ error, positive, ...rest }: SelectProps) => {
  const [value, setValue] = React.useState<Value>();

  const options = Array.from({ length: 5 }).map((_, idx) => ({ label: `Menu item ${idx + 1}`, id: idx }));
  return (
    <div className="w-100 h-10-24">
      <FormControl
        label="Label"
        caption={error && 'Select at least one option'}
        required
        error={error}
        positive={positive}
      >
        <Select
          {...rest}
          value={value}
          options={options}
          onChange={({ value: paramValue }) => setValue(paramValue)}
          overrides={{
            Root: {
              style: {
                width: '384px',
              },
            },
          }}
        />
      </FormControl>
    </div>
  );
};
