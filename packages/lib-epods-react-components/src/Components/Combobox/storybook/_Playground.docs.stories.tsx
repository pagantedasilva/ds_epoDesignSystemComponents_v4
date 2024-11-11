import React, { useState } from 'react';
import { Combobox, ComboboxProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Combobox',
  component: Combobox,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ positive, error, disabled, size, ...args }: ComboboxProps) => {
  const [value, setValue] = useState<string>('');
  const [css] = useStyletron();

  const options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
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
            Combobox example <span className="regular">(optional)</span>
          </>
        }
      >
        <Combobox
          {...args}
          error={error}
          size={size}
          className={css({ maxWidth: '300px' })}
          id="epo-combobox"
          mapOptionToString={(option: any) => option.label}
          value={value}
          onChange={(nextValue ) => {
            setValue(nextValue );
            console.log(nextValue);
          }}
          options={options}>
        </Combobox>
      </FormControl>
    </div>
  );
};
