import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HdrStrong'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 426c46 0 84 40 84 86s-38 86-84 86-86-40-86-86 40-86 86-86zM214 682c94 0 170-76 170-170s-76-170-170-170-172 76-172 170 78 170 172 170zM726 768c142 0 256-114 256-256s-114-256-256-256-256 114-256 256 114 256 256 256z"
        />
      </SvgIcon>
    );
  })
);

export const HdrStrong = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HdrStrong'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 426c46 0 84 40 84 86s-38 86-84 86-86-40-86-86 40-86 86-86zM214 682c94 0 170-76 170-170s-76-170-170-170-172 76-172 170 78 170 172 170zM726 768c142 0 256-114 256-256s-114-256-256-256-256 114-256 256 114 256 256 256z"
        />
      </SvgIcon>
    );
  })
);
