import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Combobox } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';
import { ISmartProps, Option } from '../types';

export default {
  title: 'Forms/Combobox/Patterns/Overrides',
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

const bffOptions: Option[] = [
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

export const Overrides = (args: ISmartProps) => {
  const [value, setValue] = useState('');

  return (
    <div style={{ width: '400px', height: '260px' }}>
      <FormControl caption="Optional help text" label={<>Combobox with search example</>}>
        <Combobox
          value={value}
          mapOptionToString={(o: any) => o.label}
          onChange={(nextValue) => setValue(nextValue)}
          options={bffOptions}
          overrides={{
            Root: { style: { padding: '10px', backgroundColor: 'var(--epods--color-blue-100)' } },
            InputContainer: {
              style: { padding: '10px', backgroundColor: 'var(--epods--color-lightgreen-900)' },
            },
            Input: {
              props: {
                overrides: {
                  Root: {
                    style: { padding: '10px', backgroundColor: 'var(--epods--color-bluegrey-700)' },
                  },
                },
              },
            },
            Popover: {
              props: {
                overrides: {
                  Body: {
                    style: { padding: '12px', backgroundColor: 'var(--epods--color-bluegrey-700)reen' },
                  },
                },
              },
            },
            ListBox: {
              style: { padding: '12px', backgroundColor: 'var(--epods--color-lightgreen-900)' },
            },
            ListItem: {
              style: { padding: '12px', backgroundColor: 'var(--epods--color-blue-100)' },
            },
          }}
        />
      </FormControl>
    </div>
  );
};
