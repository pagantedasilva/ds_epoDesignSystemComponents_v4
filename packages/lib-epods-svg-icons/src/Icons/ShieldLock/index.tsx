import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShieldLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 981.333l-384-170.667v-256c0-236.8 163.84-458.24 384-512 220.16 53.76 384 275.2 384 512v256l-384 170.667zM512 725.333c59.733 0 119.467-46.933 119.467-106.667v-64c25.6 0 51.2-25.6 51.2-55.467v-149.333c0-25.6-25.6-51.2-55.467-51.2h-234.667c-25.6 0-51.2 25.6-51.2 55.467v149.333c0 25.6 25.6 51.2 51.2 51.2v64c0 59.733 59.733 106.667 119.467 106.667zM512 674.133c-34.133 0-64-21.333-64-55.467v-64h128v64c0 34.133-29.867 55.467-64 55.467z"
        />
      </SvgIcon>
    );
  })
);

export const ShieldLock = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShieldLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 981.333l-384-170.667v-256c0-236.8 163.84-458.24 384-512 220.16 53.76 384 275.2 384 512v256l-384 170.667zM512 725.333c59.733 0 119.467-46.933 119.467-106.667v-64c25.6 0 51.2-25.6 51.2-55.467v-149.333c0-25.6-25.6-51.2-55.467-51.2h-234.667c-25.6 0-51.2 25.6-51.2 55.467v149.333c0 25.6 25.6 51.2 51.2 51.2v64c0 59.733 59.733 106.667 119.467 106.667zM512 674.133c-34.133 0-64-21.333-64-55.467v-64h128v64c0 34.133-29.867 55.467-64 55.467z"
        />
      </SvgIcon>
    );
  })
);
