import React from 'react';
import { DropdownButton as BaseDropdownButton } from '@epo/epods-react-components/src/Components/Dropdown-button';
import { CustomButtonProps } from './types';

export const CustomButton = React.forwardRef((props: CustomButtonProps, ref) => {
  const { overrides, ...rest } = props;

  return <BaseDropdownButton {...rest} ref={ref} theme="minimal" size="large" componentToTest="epo-custombutton" />;
});
