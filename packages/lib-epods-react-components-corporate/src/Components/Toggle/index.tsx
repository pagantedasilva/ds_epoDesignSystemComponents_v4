import { Toggle as BaseToggle } from '@epo/epods-react-components/src/Components/Toggle';
import React from 'react';
import { ToggleProps } from './types';

export const Toggle = React.forwardRef((props: ToggleProps, ref) => {
  const { children, id, ...rest } = props;

  return (
    <>
      <BaseToggle {...rest} id={id} ref={ref}>
        {children}
      </BaseToggle>
    </>
  );
});
