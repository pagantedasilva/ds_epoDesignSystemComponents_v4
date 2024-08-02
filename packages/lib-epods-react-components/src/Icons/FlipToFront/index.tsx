import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlipToFront'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 128v86h86v-86h-86zM470 128v86h84v-86h-84zM810 384v426h-426v-426h426zM810 896c46 0 86-40 86-86v-426c0-46-40-86-86-86h-426c-48 0-86 40-86 86v426c0 46 38 86 86 86h426zM640 128v86h86v-86h-86zM128 640v86h86v-86h-86zM214 128c-48 0-86 40-86 86h86v-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86z"
        />
      </SvgIcon>
    );
  })
);

export const FlipToFront = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlipToFront'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 128v86h86v-86h-86zM470 128v86h84v-86h-84zM810 384v426h-426v-426h426zM810 896c46 0 86-40 86-86v-426c0-46-40-86-86-86h-426c-48 0-86 40-86 86v426c0 46 38 86 86 86h426zM640 128v86h86v-86h-86zM128 640v86h86v-86h-86zM214 128c-48 0-86 40-86 86h86v-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86z"
        />
      </SvgIcon>
    );
  })
);
