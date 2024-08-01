import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Business'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 384v-86h-86v86h86zM768 554v-84h-86v84h86zM854 214v426h-342v-86h86v-84h-86v-86h86v-86h-86v-84h342zM426 726v84h-84v-84h84zM426 554v86h-84v-86h84zM426 384v86h-84v-86h84zM426 214v84h-84v-84h84zM256 726v84h-86v-84h86zM256 554v86h-86v-86h86zM256 384v86h-86v-86h86zM256 214v84h-86v-84h86zM512 726h426v-598h-852v768h426v-170z"
        />
      </SvgIcon>
    );
  })
);

export const Business = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Business'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 384v-86h-86v86h86zM768 554v-84h-86v84h86zM854 214v426h-342v-86h86v-84h-86v-86h86v-86h-86v-84h342zM426 726v84h-84v-84h84zM426 554v86h-84v-86h84zM426 384v86h-84v-86h84zM426 214v84h-84v-84h84zM256 726v84h-86v-84h86zM256 554v86h-86v-86h86zM256 384v86h-86v-86h86zM256 214v84h-86v-84h86zM512 726h426v-598h-852v768h426v-170z"
        />
      </SvgIcon>
    );
  })
);
