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

export const IconsLists = ({ error, disabled, ...args }: DropdownProps) => {
  const [value, setValue] = useState<any>();
  const [css] = useStyletron();

  const options = [
    { label: 'Share', id: '#FAEBD7', icon: 'share' },
    { label: 'Print', id: '#00FFFF', icon: 'print' },
    { label: 'Support', id: '#7FFFD4', icon: 'email_info' },
    { label: 'RSS Feed', id: '#F0FFFF', icon: 'rss_feed' },
    { label: 'Contact', id: '#F5F5DC', icon: 'flag' },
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
          listType="icons"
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
