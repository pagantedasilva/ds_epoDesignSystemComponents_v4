import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM384 640v86h512v-86h-512zM128 470v84h768v-84h-768zM384 298v86h512v-86h-512zM128 128v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);

export const FormatAlignRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM384 640v86h512v-86h-512zM128 470v84h768v-84h-768zM384 298v86h512v-86h-512zM128 128v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);
