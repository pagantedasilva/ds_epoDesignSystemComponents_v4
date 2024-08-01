import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Input'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 342v128h-428v84h428v128l170-170zM896 896c46 0 86-38 86-86v-598c0-46-40-84-86-84h-768c-46 0-86 38-86 84v172h86v-172h768v600h-768v-172h-86v170c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const Input = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Input'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 342v128h-428v84h428v128l170-170zM896 896c46 0 86-38 86-86v-598c0-46-40-84-86-84h-768c-46 0-86 38-86 84v172h86v-172h768v600h-768v-172h-86v170c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
