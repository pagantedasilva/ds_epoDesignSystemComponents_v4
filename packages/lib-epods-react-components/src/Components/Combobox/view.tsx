import React, { useState } from 'react';
import { Combobox } from 'baseui/combobox';
import { mergeOverrides } from 'baseui';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    overrides,
    disabled,
    readOnly,
    onFocus,
    onBlur,
    positive = false,
    autoSelectOnFocus = false,
    ...rest
  } = props;
  const [isFocused, setIsFocused] = useState(false);
  const localOverrides = customOverrides(props, positive, isFocused) as any;

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);

    // Auto-select content if autoSelectOnFocus is enabled
    if (autoSelectOnFocus && event.target instanceof HTMLInputElement) {
      event.target.select();
    }

    if (onFocus) {
      onFocus(event);
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (onBlur) {
      onBlur(event);
    }
  };

  return (
    <Combobox
      {...rest}
      disabled={disabled || readOnly}
      overrides={overrides ? mergeOverrides(localOverrides, overrides as any) : localOverrides}
      inputRef={ref}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  );
});

export default View;
