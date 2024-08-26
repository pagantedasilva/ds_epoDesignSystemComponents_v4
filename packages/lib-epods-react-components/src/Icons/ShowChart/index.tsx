import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShowChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M150 236l-64 64 320 320 170-172 302 340 60-60-362-408-170 172z"
        />
      </SvgIcon>
    );
  })
);

export const ShowChart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShowChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M150 236l-64 64 320 320 170-172 302 340 60-60-362-408-170 172z"
        />
      </SvgIcon>
    );
  })
);
