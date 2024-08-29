import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EqualizeViewers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M341.333 938.667h-170.667v-507.733h170.667v507.733zM597.333 938.667h-170.667v-507.733h170.667v507.733zM682.667 938.667h170.667v-507.733h-170.667v507.733zM682.667 85.333l170.667 128-170.667 128v-85.333h-341.333v85.333l-170.667-128 170.667-128v81.067h341.333v-81.067z"
        />
      </SvgIcon>
    );
  })
);

export const EqualizeViewers = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EqualizeViewers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M341.333 938.667h-170.667v-507.733h170.667v507.733zM597.333 938.667h-170.667v-507.733h170.667v507.733zM682.667 938.667h170.667v-507.733h-170.667v507.733zM682.667 85.333l170.667 128-170.667 128v-85.333h-341.333v85.333l-170.667-128 170.667-128v81.067h341.333v-81.067z"
        />
      </SvgIcon>
    );
  })
);
