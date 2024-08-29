import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Navigation'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 938l320-780-30-30-290 128-290-128-30 30z" />
      </SvgIcon>
    );
  })
);

export const Navigation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Navigation'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 938l320-780-30-30-290 128-290-128-30 30z" />
      </SvgIcon>
    );
  })
);
