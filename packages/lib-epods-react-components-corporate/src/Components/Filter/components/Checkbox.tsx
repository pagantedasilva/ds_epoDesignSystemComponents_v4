import React from 'react';
import { SyntheticEvent } from 'react';
import { Checkbox as BaseCheckbox } from '../../Checkbox';
import { checkboxOverrides } from '../overrides';

export const Checkbox = ({ children, onChange, ...props }) => {
  const handleChange = (e: SyntheticEvent) => {
    if (onChange) {
      e.preventDefault();
      onChange(e);
    }
  };

  return (
    <BaseCheckbox overrides={checkboxOverrides()} onChange={handleChange} {...props}>
      {children}
    </BaseCheckbox>
  );
};
