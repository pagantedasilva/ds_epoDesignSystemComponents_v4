import React from 'react';
import { DropdownButton as BaseDropdownButton } from '@epo/epods-react-components/lib/Components/Dropdown-button';
import { CustomButtonProps } from './types';

import * as meta from '../../meta-data.json';

export const CustomButton = React.forwardRef((props: CustomButtonProps, ref) => {
  const { ...rest } = props;

  return (
    <BaseDropdownButton
      data-epo={`epo-custombutton-${meta.version}`}
      {...{ part: `epo-custombutton-${meta.version}` }}
      {...rest}
      ref={ref}
      theme="minimal"
      size="large"
      testId="epo-custombutton"
    />
  );
});
