import React, { useState } from 'react';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Value } from '../types';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Dropdown',
  component: Dropdown,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ positive, error, disabled, size, ...args }: DropdownProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  const [css, theme] = useStyletron();
  const options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { separator: true, disabled: true },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
    { label: 'Red', id: '#FAEBD8' },
    { label: 'Blue', id: '#00FFF8' },
    { label: 'Green', id: '#7FFFD8' },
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
        positive={positive}
        size={size}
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
          size={size}
          className={css({ maxWidth: '300px' })}
          id="epo-dropdown-97586"
          value={value}
          onChange={(params) => {
            setValue(params.value);
            console.log(params.value);
          }}
          onInputChange={(value) => {
            console.log(value.target?.value);
          }}
          options={options}
          escapeClearsValue
          onBlurResetsInput
          backspaceRemoves
          onSelectResetsInput
          maxDropdownHeight="min(50vh, 500px)"
          overrides={{
            DropdownContainer: {
              style: {
                minWidth: '400px',
              },
            },
          }}
        ></Dropdown>
      </FormControl>
    </div>
  );
};
