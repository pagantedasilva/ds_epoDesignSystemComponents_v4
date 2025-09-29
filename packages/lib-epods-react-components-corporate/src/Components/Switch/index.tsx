import React from 'react';
import { Toggle as BaseToggle } from '@epo/epods-react-components/lib/Components/Toggle';
import { SwitchProps } from './types';

export const Switch = React.forwardRef((props: SwitchProps, ref) => {
  const { children, id, ...rest } = props;

  return (
    <BaseToggle {...rest} id={id} ref={ref} toggleSize={'default'}>
      {children}
    </BaseToggle>
  );
});
