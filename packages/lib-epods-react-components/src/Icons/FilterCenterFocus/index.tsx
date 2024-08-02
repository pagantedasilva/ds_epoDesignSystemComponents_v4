import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterCenterFocus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 640c70 0 128-58 128-128s-58-128-128-128-128 58-128 128 58 128 128 128zM810 214v170h86v-170c0-46-40-86-86-86h-170v86h170zM810 896c46 0 86-40 86-86v-170h-86v170h-170v86h170zM214 810v-170h-86v170c0 46 40 86 86 86h170v-86h-170zM214 384v-170h170v-86h-170c-46 0-86 40-86 86v170h86z"
        />
      </SvgIcon>
    );
  })
);

export const FilterCenterFocus = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterCenterFocus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 640c70 0 128-58 128-128s-58-128-128-128-128 58-128 128 58 128 128 128zM810 214v170h86v-170c0-46-40-86-86-86h-170v86h170zM810 896c46 0 86-40 86-86v-170h-86v170h-170v86h170zM214 810v-170h-86v170c0 46 40 86 86 86h170v-86h-170zM214 384v-170h170v-86h-170c-46 0-86 40-86 86v170h86z"
        />
      </SvgIcon>
    );
  })
);
