import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NavigateNext'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M426 768l256-256-256-256-60 60 196 196-196 196z" />
      </SvgIcon>
    );
  })
);

export const NavigateNext = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NavigateNext'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M426 768l256-256-256-256-60 60 196 196-196 196z" />
      </SvgIcon>
    );
  })
);
