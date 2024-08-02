import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkErase'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 982c46 0 86-40 86-86v-768c0-46-40-86-86-86h-426c-46 0-86 40-86 86v128h86v-86h426v684h-426v-86h-86v128c0 46 40 86 86 86h426zM554 674l-170-170 170-172-42-42-170 170-172-170-42 42 170 172-170 170 42 42 172-170 170 170z"
        />
      </SvgIcon>
    );
  })
);

export const PhonelinkErase = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkErase'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 982c46 0 86-40 86-86v-768c0-46-40-86-86-86h-426c-46 0-86 40-86 86v128h86v-86h426v684h-426v-86h-86v128c0 46 40 86 86 86h426zM554 674l-170-170 170-172-42-42-170 170-172-170-42 42 170 172-170 170 42 42 172-170 170 170z"
        />
      </SvgIcon>
    );
  })
);
