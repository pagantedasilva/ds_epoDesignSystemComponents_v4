import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalHotel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726c94 0 172-78 172-172v-384h-86v128h-768v-128h-86v640h86v-384h342v300h340zM298 470c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);

export const LocalHotel = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalHotel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726c94 0 172-78 172-172v-384h-86v128h-768v-128h-86v640h86v-384h342v300h340zM298 470c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);
