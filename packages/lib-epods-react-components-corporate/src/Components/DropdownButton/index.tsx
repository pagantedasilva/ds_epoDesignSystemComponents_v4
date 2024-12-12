import React from 'react';
import { DropdownButton as BaseDropdownButton } from '@epo/epods-react-components/lib/Components/Dropdown-button';
import { DropdownButtonProps } from './types';

export const DropdownButton = React.forwardRef((props: DropdownButtonProps, ref: any) => {

  return (
    <BaseDropdownButton
      {...props}
    />
  );
});
