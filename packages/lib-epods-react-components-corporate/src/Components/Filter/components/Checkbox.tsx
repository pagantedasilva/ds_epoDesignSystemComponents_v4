import React from 'react';
import { SyntheticEvent } from 'react';
import { Checkbox as BaseCheckbox } from '../../Checkbox';
import { checkboxOverrides } from '../overrides';
import { mergeOverrides } from 'baseui';

export const Checkbox = ({ children, onChange, customOverrides, overrides: propsOverrides, ...props }) => {
  const handleChange = (e: SyntheticEvent) => {
    if (onChange) {
      e.preventDefault();
      onChange(e);
    }
  };

  const mergedOverrides = mergeOverrides(mergeOverrides(checkboxOverrides(), propsOverrides), customOverrides);

  return (
    <BaseCheckbox {...props} overrides={mergedOverrides} onChange={handleChange}>
      {children}
    </BaseCheckbox>
  );
};
