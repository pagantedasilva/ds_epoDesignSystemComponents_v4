import { Steps } from 'primereact/steps';
import React from 'react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { testId = 'epo-step', variant = 'decorated-square', placement = 'left', size = 'default', ...rest } = props;

  return (
    <Steps
      data-testid={testId}
      ref={ref}
      data-variant={variant}
      data-placement={placement}
      data-size={size}
      {...getBaseCustomProps(props)}
      {...rest}
    />
  );
});
