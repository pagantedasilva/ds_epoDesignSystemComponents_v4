import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NavigateBefore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M658 708l-196-196 196-196-60-60-256 256 256 256z"
        />
      </SvgIcon>
    );
  })
);

export const NavigateBefore = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NavigateBefore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M658 708l-196-196 196-196-60-60-256 256 256 256z"
        />
      </SvgIcon>
    );
  })
);
