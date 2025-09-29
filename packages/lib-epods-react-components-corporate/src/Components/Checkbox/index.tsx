import { Checkbox as BaseCheckbox } from '@epo/epods-react-components/lib/Components/Checkbox';
import { mergeOverrides } from 'baseui';
import React from 'react';
import { CheckboxProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';

export const Checkbox = React.forwardRef((props: CheckboxProps, ref) => {
  const { children, id, overrides = {}, ...rest } = props;

  const customOverrides = {
    Checkmark: {
      style: ({ $isFocused }) => ({
        ...($isFocused ? focusRing : {}),
      }),
    },
  };

  return (
    <BaseCheckbox
      {...rest}
      id={id}
      ref={ref}
      size="default"
      checkboxSize="default"
      overrides={overrides ? mergeOverrides(customOverrides, overrides) : customOverrides}
    >
      {children}
    </BaseCheckbox>
  );
});
