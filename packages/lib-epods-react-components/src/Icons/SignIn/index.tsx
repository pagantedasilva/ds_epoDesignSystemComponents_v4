import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignIn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M469.333 725.333l-59.733-59.733 110.933-110.933h-435.2v-85.333h435.2l-110.933-110.933 59.733-59.733 213.333 213.333-213.333 213.333zM853.333 213.333h-341.333v-85.333h341.333c46.933 0 85.333 38.4 85.333 85.333v597.333c0 46.933-38.4 85.333-85.333 85.333h-341.333v-85.333h341.333v-597.333z"
        />
      </SvgIcon>
    );
  })
);

export const SignIn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignIn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M469.333 725.333l-59.733-59.733 110.933-110.933h-435.2v-85.333h435.2l-110.933-110.933 59.733-59.733 213.333 213.333-213.333 213.333zM853.333 213.333h-341.333v-85.333h341.333c46.933 0 85.333 38.4 85.333 85.333v597.333c0 46.933-38.4 85.333-85.333 85.333h-341.333v-85.333h341.333v-597.333z"
        />
      </SvgIcon>
    );
  })
);
