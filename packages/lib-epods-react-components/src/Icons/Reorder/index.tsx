import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Reorder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 810h768v-84h-768v84zM128 554v86h768v-86h-768zM128 214v84h768v-84h-768zM128 384v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);

export const Reorder = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Reorder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 810h768v-84h-768v84zM128 554v86h768v-86h-768zM128 214v84h768v-84h-768zM128 384v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);
