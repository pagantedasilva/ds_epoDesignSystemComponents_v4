import React, { useState } from 'react';
import { Dropdown } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../FormControl';
import { DropdownProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Dropdown/Variants',
  component: Dropdown,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const GroupLists = ({ error, disabled, ...args }: DropdownProps) => {
  const [value, setValue] = useState<any>();
  const [css] = useStyletron();

  const options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { separator: true, disabled: true },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
    { label: 'Red', id: '#FAEBD8' },
    { label: 'Blue', id: '#00FFF8' },
    { label: 'Green', id: '#7FFFD8' },
    { separator: true, disabled: true },
    { label: 'Purple', id: '#F0FFF8' },
    { label: 'Black', id: '#F5F5D8' },
    { label: 'Light-blue', id: '#FAEBD1' },
    { label: 'Yellow', id: '#00FFF1' },
    { label: 'Orange', id: '#7FFFD1' },
    { label: 'Violet', id: '#F0FFF1' },
    { label: 'Cyan', id: '#F5F5D1' },
  ];
  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '300px',
      }}
    >
      <FormControl
        disabled={disabled}
        error={error}
        caption="Optional help text"
        label={
          <>
            Dropdown example <span className="regular">(optional)</span>
          </>
        }
      >
        <Dropdown
          {...args}
          size="regular"
          error={error}
          className={css({ maxWidth: '324px' })}
          id="epo-dropdown-97586"
          value={value}
          maxDropdownHeight="min(50vh, 500px)"
          options={options}
          onChange={(params) => {
            setValue(params.value);
            console.log(params.value);
          }}
          onInputChange={(event) => {
            console.log(event.currentTarget?.value);
          }}
        ></Dropdown>
      </FormControl>
    </div>
  );
};
