import { Tooltip as BaseTooltip } from '@epo/epods-react-components/lib/Components/Tooltip';
import React from 'react';
import { TooltipProps } from './types';

export const Tooltip = React.forwardRef((props: TooltipProps, ref) => {
  const { id, ...rest } = props;

  return (
    <>
      <BaseTooltip {...rest} id={id} ref={ref} />
    </>
  );
});
