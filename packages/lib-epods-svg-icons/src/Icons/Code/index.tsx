import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Code'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M622 316l198 196-198 196 60 60 256-256-256-256zM402 316l-60-60-256 256 256 256 60-60-198-196z"
        />
      </SvgIcon>
    );
  })
);

export const Code = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Code'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M622 316l198 196-198 196 60 60 256-256-256-256zM402 316l-60-60-256 256 256 256 60-60-198-196z"
        />
      </SvgIcon>
    );
  })
);
