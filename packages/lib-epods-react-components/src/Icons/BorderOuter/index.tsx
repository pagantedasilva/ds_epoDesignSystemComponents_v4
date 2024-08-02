import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderOuter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 554v-84h-86v84h86zM554 384v-86h-84v86h84zM810 214v596h-596v-596h596zM128 896h768v-768h-768v768zM726 554v-84h-86v84h86zM554 554v-84h-84v84h84zM554 726v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);

export const BorderOuter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderOuter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 554v-84h-86v84h86zM554 384v-86h-84v86h84zM810 214v596h-596v-596h596zM128 896h768v-768h-768v768zM726 554v-84h-86v84h86zM554 554v-84h-84v84h84zM554 726v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);
