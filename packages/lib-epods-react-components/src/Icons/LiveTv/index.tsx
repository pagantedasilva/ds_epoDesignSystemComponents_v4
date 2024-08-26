import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LiveTv'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 598l298-172-298-170v342zM896 170v512h-768v-512h768zM896 768c46 0 86-38 86-86v-512c0-46-40-84-86-84h-768c-46 0-86 38-86 84v512c0 48 40 86 86 86h324l-140 140 30 30 170-170 170 170 30-30-140-140h324z"
        />
      </SvgIcon>
    );
  })
);

export const LiveTv = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LiveTv'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 598l298-172-298-170v342zM896 170v512h-768v-512h768zM896 768c46 0 86-38 86-86v-512c0-46-40-84-86-84h-768c-46 0-86 38-86 84v512c0 48 40 86 86 86h324l-140 140 30 30 170-170 170 170 30-30-140-140h324z"
        />
      </SvgIcon>
    );
  })
);
