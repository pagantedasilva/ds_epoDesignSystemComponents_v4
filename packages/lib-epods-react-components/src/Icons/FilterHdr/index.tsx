import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterHdr'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 768l384-512h-940l256 342 192-256 68 50-120 162z"
        />
      </SvgIcon>
    );
  })
);

export const FilterHdr = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterHdr'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 768l384-512h-940l256 342 192-256 68 50-120 162z"
        />
      </SvgIcon>
    );
  })
);
