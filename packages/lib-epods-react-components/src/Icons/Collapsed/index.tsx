import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Collapsed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M683.854 645.067l181.321 181.321-60.339 60.34-181.321-181.321-90.509 90.51 0.303-241.058 241.058-0.303-90.513 90.511zM249.637 512.111l241.057-0.303 0.303-241.058-90.51 90.509-181.321-181.321-60.34 60.339 181.321 181.321-90.51 90.513z"
        />
      </SvgIcon>
    );
  })
);

export const Collapsed = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Collapsed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M683.854 645.067l181.321 181.321-60.339 60.34-181.321-181.321-90.509 90.51 0.303-241.058 241.058-0.303-90.513 90.511zM249.637 512.111l241.057-0.303 0.303-241.058-90.51 90.509-181.321-181.321-60.34 60.339 181.321 181.321-90.51 90.513z"
        />
      </SvgIcon>
    );
  })
);
