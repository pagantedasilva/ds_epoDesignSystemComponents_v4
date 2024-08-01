import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowDraw'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M566.668 887.337l322.441 1.886-1.886-322.442-129.907 129.911-561.916-561.915-60.509 60.51 561.915 561.914-130.138 130.136z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowDraw = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowDraw'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M566.668 887.337l322.441 1.886-1.886-322.442-129.907 129.911-561.916-561.915-60.509 60.51 561.915 561.914-130.138 130.136z"
        />
      </SvgIcon>
    );
  })
);
