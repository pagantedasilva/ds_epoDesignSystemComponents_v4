import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Combobox } from '../index';
import { ISmartProps, Option } from '../types';

import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';

export default {
  title: 'Form/Combobox',
  component: Combobox,
  argTypes: argTypes,
  parameters: {
    docs: {
      description: {
        component: '',
      },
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

export const Info = (args: ISmartProps) => {
    const [value, setValue] = React.useState('');
    const [css] = useStyletron();

  return (
    <FormControl
      caption="Optional help text"
      label={
        <>
          Dropdown example <span className="regular">(optional)</span>
        </>
      }
    >
        <Combobox
          {...args}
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
  );
};

export const Filter = (args: ISmartProps) => {
    const [value, setValue] = React.useState('');
    const [css] = useStyletron();
  
    function mapOptionToString(option: Option): string {
      return option.label;
    }
  
    const filteredOptions = React.useMemo(() => {
      return options.filter((option) => {
        const optionAsString = mapOptionToString(option);
        return optionAsString.toLowerCase().includes(value.toLowerCase());
      });
    }, [options, value]);
  
    return (
      <div className={css({ width: '375px', padding: '12px 48px' })}>
        <Combobox
          value={value}
          onChange={(nextValue) => setValue(nextValue)}
          mapOptionToString={(option: any) => option.label}
          options={filteredOptions}
        />
      </div>
    );
};

export const FilterWithAutoSelectOnFocus = (args: ISmartProps) => {
  const [value, setValue] = React.useState('');
  const [css] = useStyletron();

  function mapOptionToString(option: Option): string {
    return option.label;
  }

  const filteredOptions = React.useMemo(() => {
    return options.filter((option: any) => {
      const optionAsString = mapOptionToString(option);
      return optionAsString.toLowerCase().includes(value.toLowerCase());
    });
  }, [options, value]);

  return (
    <div className={css({ width: '375px', padding: '12px 48px' })}>
      <Combobox
        value={value}
        onChange={(nextValue) => setValue(nextValue)}
        mapOptionToString={(option: any) => option.label}
        options={filteredOptions}
        autoSelectOnFocus
      />
    </div>
  );
};

export const Variants = (args: ISmartProps) => {
  return (
    <div style={{ width: '400px' }}>
      <Combobox
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
        positive
      />
      <br />
      <Combobox
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
        error
      />
      <br />
      <Combobox 
        options={options} 
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
        disabled 
       />
      <br />
      <Combobox
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
        readOnly
      />
    </div>
  );
};

export const Sizes = (args: ISmartProps) => {
  return (
    <div style={{ width: '400px' }}>
    <Combobox
        size="mini"
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
      />
      <br />
      <Combobox
        size="compact"
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
      />
      <br />
      <Combobox
        size="default"
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
      />
      <br />
      <Combobox
        size="large"
        options={options}
        mapOptionToString={(option: any) => option.label}
        value={''}
        onChange={(nextValue ) => {
            console.log(nextValue);
        }}
      />
    </div>
  );
};

export const LongOptionLabelText = (args: ISmartProps) => {
  const [value, setValue] = useState<string>('');
  const [css] = useStyletron();
  return (
    <FormControl
      caption="Optional help text"
      label={
        <>
          Dropdown example <span className="regular">(optional)</span>
        </>
      }
    >
      <Combobox
        className={css({ width: '400px' })}
        id="epo-dropdown-97586"
        mapOptionToString={(option: any) => option.label}
        value={value}
        onChange={(nextValue ) => {
          setValue(nextValue );
          console.log(nextValue);
        }}
        options={[
          {
            label:
              'AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite AntiqueWhite',
            id: '#FAEBD7',
          },
          {
            label:
              'Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua Aqua',
            id: '#00FFFF',
          },
          {
            label:
              'Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine Aquamarine',
            id: '#7FFFD4',
          },
          {
            label: 'Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure Azure',
            id: '#F0FFFF',
          },
          {
            label:
              'Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige Beige',
            id: '#F5F5DC',
          },
        ]}
      ></Combobox>
    </FormControl>
  );
};