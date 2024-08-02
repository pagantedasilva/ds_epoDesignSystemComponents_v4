import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlashOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 938h428l-172-340h172l-300-512v384h-128v468z"
        />
      </SvgIcon>
    );
  })
);

export const FlashOn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlashOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 938h428l-172-340h172l-300-512v384h-128v468z"
        />
      </SvgIcon>
    );
  })
);
