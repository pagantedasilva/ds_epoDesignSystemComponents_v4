import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PowerInput'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 384v86h214v-86h-214zM384 384v86h214v-86h-214zM86 384v86h212v-86h-212zM86 640h810v-86h-810v86z"
        />
      </SvgIcon>
    );
  })
);

export const PowerInput = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PowerInput'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 384v86h214v-86h-214zM384 384v86h214v-86h-214zM86 384v86h212v-86h-212zM86 640h810v-86h-810v86z"
        />
      </SvgIcon>
    );
  })
);
