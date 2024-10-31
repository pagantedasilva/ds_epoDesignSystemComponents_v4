import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Combobox } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';
import { ISmartProps, Option } from '../types';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Forms/Combobox/Patterns/Node Replacement',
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

const replacementNode = ({ isSelected, option }) => {
  const [css] = useStyletron();
  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'center',
        height: '30px',
      })}
    >
      <div
        className={css({
          backgroundColor: option.id,
          height: '12px',
          marginRight: '8px',
          width: '16px',
        })}
      />
      {option.label}
    </div>
  );
}

export const NodeReplacement = (args: ISmartProps) => {
  const [value, setValue] = useState('');

  return (
    <div style={{ width: '400px', height: '260px' }}>
      <FormControl
        caption="Optional help text"
        label={
          <>
            Combobox with different node
          </>
        }
      >
      <Combobox
        value={value}
        onChange={(nextValue) => setValue(nextValue)}
        mapOptionToString={(o: any) => o.label}
        mapOptionToNode={replacementNode}
        options={bffOptions}
      />
      </FormControl>
    </div>
  );
};
