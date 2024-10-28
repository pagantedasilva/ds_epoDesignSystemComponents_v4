import React, { useState } from 'react';
import { Dropdown } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../FormControl';
import { DropdownProps } from '../types';
import { argTypes } from './config/argTypes';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

export default {
  title: 'Forms/Dropdown/Variants',
  component: Dropdown,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const CustomItemsList = ({ error, disabled, ...args }: DropdownProps) => {
  const [value, setValue] = useState<any>();
  const [css] = useStyletron();

  // Icons
  const options = [
    {
      label: 'BIT Services',
      id: '#FAEBD71',
      endEnhancer: () => (
        <div className="d-flex align-items-center">
          <MIcon icon="phone" />
          <div className="ml-xs">7979</div>
        </div>
      ),
    },
    {
      label: 'HR',
      id: '#FAEBD72',
      endEnhancer: () => (
        <div className="d-flex align-items-center">
          <MIcon icon="phone" />
          <div className="ml-xs">8585</div>
        </div>
      ),
    },
    {
      label: 'Service online',
      id: '#FAEBD73',
      endEnhancer: () => (
        <div className="d-flex align-items-center">
          <MIcon icon="phone" />
          <div className="ml-xs">6988</div>
        </div>
      ),
    },
    {
      label: 'Health and safety',
      id: '#FAEBD74',
      endEnhancer: () => (
        <div className="d-flex align-items-center">
          <MIcon icon="phone" />
          <div className="ml-xs">4592</div>
        </div>
      ),
    },
    { separator: true, disabled: true },
    {
      label: 'Other contacts',
      id: '#FAEBD75',
    },
    {
      label: 'Phonebook',
      id: '#FAEBD76',
      endEnhancer: () => (
        <div className="d-flex align-items-center">
          <MIcon icon="phone" />
          <div className="ml-xs">7154</div>
        </div>
      ),
    },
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
