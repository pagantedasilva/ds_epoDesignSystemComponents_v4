import React from 'react';
import { DropdownButton as BaseDropdownButton } from '@epo/epods-react-components/src/Components/Dropdown-button';
import { DropdownButtonProps } from './types';
import { buttonOverrides } from './overrides';

export const DropdownButton = React.forwardRef((props: DropdownButtonProps, ref: any) => {

  return (
    <BaseDropdownButton
      buttonOverrides={buttonOverrides(props)}
      {...props}
    />
  );
});
