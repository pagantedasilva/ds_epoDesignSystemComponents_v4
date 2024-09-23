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

export const GroupListsWithHeader = ({ error, disabled, ...args }: DropdownProps) => {
  const [value, setValue] = useState<any>();
  const [css] = useStyletron();

  const options = {
    __ungrouped: [
      { id: 'Black', label: 'Black', color: '#000000' },
      { separator: true, disabled: true },
    ],
    Blueish: [
      { id: 'AliceBlue', label: 'AliceBlue', color: '#F0F8FF' },
      { id: 'Aqua', label: 'Aqua', color: '#00FFFF' },
      { id: 'Aquamarine', label: 'Aquamarine', color: '#7FFFD4' },
      { separator: true, disabled: true },
    ],
    Whiteish: [
      { id: 'AntiqueWhite', label: 'AntiqueWhite', color: '#FAEBD7' },
      { id: 'Azure', label: 'Azure', color: '#F0FFFF' },
      { id: 'Beige', label: 'Beige', color: '#F5F5DC' },
    ],
  };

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
