import React, { useState } from 'react';

import { Dropdown as BaseDropdown } from '@epo/epods-react-components/src/Components/Dropdown';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

import { DropdownProps } from './types';
import { OnChangeParams } from '@epo/epods-react-components/lib/Components/Dropdown/types';

export const Dropdown = React.forwardRef((props: DropdownProps, ref) => {
  const { error, overrides, onChange, ...rest } = props;

  const onChangeHandler = (params: OnChangeParams) => {
    console.log(params);
    onChange?.(params);
  };

  return (
    <BaseDropdown
      {...rest}
      ref={ref}
      clearable={false}
      searchable={false}
      size="default"
      error={error}
      onChange={(params) => onChangeHandler(params)}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
    ></BaseDropdown>
  );
});
