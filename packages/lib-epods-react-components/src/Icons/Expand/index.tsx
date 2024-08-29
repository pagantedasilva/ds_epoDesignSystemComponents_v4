import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Expand'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M349.866 332.191l181.321 181.321-60.34 60.339-181.321-181.321-90.51 90.513 0.302-241.058 241.057-0.303-90.51 90.509zM583.624 867.65l241.058-0.302 0.303-241.057-90.509 90.509-181.321-181.321-60.339 60.339 181.321 181.321-90.513 90.51z"
        />
      </SvgIcon>
    );
  })
);

export const Expand = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Expand'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M349.866 332.191l181.321 181.321-60.34 60.339-181.321-181.321-90.51 90.513 0.302-241.058 241.057-0.303-90.51 90.509zM583.624 867.65l241.058-0.302 0.303-241.057-90.509 90.509-181.321-181.321-60.339 60.339 181.321 181.321-90.513 90.51z"
        />
      </SvgIcon>
    );
  })
);
