import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignJustify'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM128 640v86h768v-86h-768zM128 470v84h768v-84h-768zM128 298v86h768v-86h-768zM128 128v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);

export const FormatAlignJustify = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatAlignJustify'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-86h-768v86zM128 640v86h768v-86h-768zM128 470v84h768v-84h-768zM128 298v86h768v-86h-768zM128 128v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);
