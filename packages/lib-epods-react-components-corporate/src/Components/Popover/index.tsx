import { Popover as BasePopover } from '@epo/epods-react-components/lib/Components/Popover';
import React from 'react';
import { PopoverProps } from './types';

export const Popover = React.forwardRef((props: PopoverProps, ref) => {
  const { id, ...rest } = props;

  return (
    <>
      <BasePopover {...rest} id={id} ref={ref} inverted />
    </>
  );
});
