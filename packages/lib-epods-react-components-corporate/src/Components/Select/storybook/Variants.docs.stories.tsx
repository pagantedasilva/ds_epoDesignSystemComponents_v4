import React from 'react';
import { Select } from '..';
import { FormControl } from '../../FormControl';
import { Value } from '..';

export default {
  title: 'Forms/Select/Variants',
  component: Select,
};

const options = Array.from({ length: 5 }).map((_, idx) => ({ label: `Menu item ${idx + 1}`, id: idx }));

export const Searchable = () => {
  const [value, setValue] = React.useState<Value>();

  return (
    <div className="w-100 h-10-24">
      <FormControl label="Label" required>
        <Select
          size="regular"
          placeholder="Search a value"
          searchable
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

export const NonClearable = () => {
  const [value, setValue] = React.useState<Value>();

  return (
    <div className="w-100 h-10-24">
      <FormControl label="Label" required>
        <Select
          size="regular"
          placeholder="Search a value"
          searchable
          clearable={false}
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

export const States = () => {
  const [value, setValue] = React.useState<Value>();
  const [valueError, setValueError] = React.useState<Value>();
  const [valueSuccess, setValueSuccess] = React.useState<Value>();

  return (
    <div className="d-flex flex-column w-100 h-10-24 gap-s">
      <FormControl label="Label" required>
        <Select
          size="regular"
          placeholder="Please choose"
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
      <FormControl label="Label" required error caption="Select at least one option">
        <Select
          size="regular"
          placeholder="Please choose"
          value={valueError}
          options={options}
          onChange={({ value: paramValue }) => setValueError(paramValue)}
          overrides={{
            Root: {
              style: {
                width: '384px',
              },
            },
          }}
        />
      </FormControl>
      <FormControl label="Label" required positive>
        <Select
          size="regular"
          placeholder="Please choose"
          value={valueSuccess}
          options={options}
          onChange={({ value: paramValue }) => setValueSuccess(paramValue)}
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
