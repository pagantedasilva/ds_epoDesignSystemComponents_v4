import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { Combobox, ComboboxProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';

export default {
  title: 'Forms/Combobox/Theme and layout/Themes',
  component: Combobox,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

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

export const Themes = (args: ComboboxProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label="Default">
          <Combobox
            options={options}
            mapOptionToString={(option: any) => option.label}
            value={''}
            onChange={(nextValue ) => {
                console.log(nextValue);
            }}
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Disabled" disabled>
          <Combobox
              options={options}
              mapOptionToString={(option: any) => option.label}
              value={''}
              onChange={(nextValue ) => {
                  console.log(nextValue);
              }}
              disabled
            />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="ReadOnly">
          <Combobox
              options={options}
              mapOptionToString={(option: any) => option.label}
              value={''}
              onChange={(nextValue ) => {
                  console.log(nextValue);
              }}
              readOnly
            />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Error" error>
          <Combobox
              options={options}
              mapOptionToString={(option: any) => option.label}
              value={''}
              onChange={(nextValue ) => {
                  console.log(nextValue);
              }}
              error
            />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Positive" positive>
          <Combobox
              options={options}
              mapOptionToString={(option: any) => option.label}
              value={''}
              onChange={(nextValue ) => {
                  console.log(nextValue);
              }}
              positive
            />
        </FormControl>
      </div>
    </div>
  );
};
