import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatIndentDecrease'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 470v84h426v-84h-426zM470 640v86h426v-86h-426zM128 896h768v-86h-768v86zM128 128v86h768v-86h-768zM128 512l170 170v-340zM470 298v86h426v-86h-426z"
        />
      </SvgIcon>
    );
  })
);

export const FormatIndentDecrease = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatIndentDecrease'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 470v84h426v-84h-426zM470 640v86h426v-86h-426zM128 896h768v-86h-768v86zM128 128v86h768v-86h-768zM128 512l170 170v-340zM470 298v86h426v-86h-426z"
        />
      </SvgIcon>
    );
  })
);
