import { Checkbox as BaseCheckbox } from '@epo/epods-react-components/lib/Components/Checkbox';
import React from 'react';
import { CheckboxProps } from './types';

export const Checkbox = React.forwardRef((props: CheckboxProps, ref) => {
  const { children, id, ...rest } = props;

  return (
    <>
      <BaseCheckbox {...rest} id={id} ref={ref} size={'default'} checkboxSize={'default'}>
        {children}
      </BaseCheckbox>
    </>
  );
});
