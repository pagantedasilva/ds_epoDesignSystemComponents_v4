import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM298 726h428v-86h-428v86zM128 470v84h768v-84h-768zM128 128v86h768v-86h-768zM298 384h428v-86h-428v86z"
        />
      </SvgIcon>
    );
  })
);

export const FormatAlignCenter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM298 726h428v-86h-428v86zM128 470v84h768v-84h-768zM128 128v86h768v-86h-768zM298 384h428v-86h-428v86z"
        />
      </SvgIcon>
    );
  })
);
