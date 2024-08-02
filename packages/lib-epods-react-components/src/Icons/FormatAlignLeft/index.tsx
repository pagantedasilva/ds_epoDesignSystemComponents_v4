import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignLeft'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM128 128v86h768v-86h-768zM128 470v84h768v-84h-768zM640 726v-86h-512v86h512zM640 384v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);

export const FormatAlignLeft = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignLeft'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM128 128v86h768v-86h-768zM128 470v84h768v-84h-768zM640 726v-86h-512v86h512zM640 384v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);
