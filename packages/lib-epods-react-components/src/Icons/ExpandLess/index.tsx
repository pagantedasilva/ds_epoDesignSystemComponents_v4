import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExpandLess'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 682l256-256-60-60-196 196-196-196-60 60z" />
      </SvgIcon>
    );
  })
);

export const ExpandLess = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExpandLess'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 682l256-256-60-60-196 196-196-196-60 60z" />
      </SvgIcon>
    );
  })
);
