import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682.666 512v341.333h42.667v85.333h-426.667v-85.333h42.667v-341.333l-85.333-85.333v-85.333h221.867v-256h68.267v256h221.867v85.333l-85.333 85.333z"
        />
      </SvgIcon>
    );
  })
);

export const Pin = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682.666 512v341.333h42.667v85.333h-426.667v-85.333h42.667v-341.333l-85.333-85.333v-85.333h221.867v-256h68.267v256h221.867v85.333l-85.333 85.333z"
        />
      </SvgIcon>
    );
  })
);
