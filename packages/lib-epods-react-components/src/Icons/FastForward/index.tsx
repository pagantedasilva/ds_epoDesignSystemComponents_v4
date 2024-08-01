import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FastForward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 768l364-256-364-256v512zM170 256v512l364-256z"
        />
      </SvgIcon>
    );
  })
);

export const FastForward = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FastForward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 768l364-256-364-256v512zM170 256v512l364-256z"
        />
      </SvgIcon>
    );
  })
);
