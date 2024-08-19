import { ProgressBar as BaseProgressBar } from '@epo/epods-react-components/lib/Components/Progress-bar';
import React from 'react';
import { ProgressBarProps } from './types';

export const ProgressBar = React.forwardRef((props: ProgressBarProps, ref) => {
  const { children, id, ...rest } = props;

  return (
    <>
      <BaseProgressBar {...rest} id={id} ref={ref} outsideLabel={true} />
    </>
  );
});
