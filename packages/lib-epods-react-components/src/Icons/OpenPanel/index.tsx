import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenPanel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768.998 769v-598.001h84.002v598.001c0 0 0 0.333 0 1 0 11.333-2.001 22.333-5.999 33-4.668 10-10.999 18.667-18.999 26-7.334 7.333-15.667 13.333-25.003 18-10.001 4-20.668 6-32 6h-600v-84h597.999zM597.999 538.999l-367.999-368-59 60.002 368 366.999-224 2v85h369.002v-370.001l-86.003 1.003v222.997z"
        />
      </SvgIcon>
    );
  })
);

export const OpenPanel = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenPanel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768.998 769v-598.001h84.002v598.001c0 0 0 0.333 0 1 0 11.333-2.001 22.333-5.999 33-4.668 10-10.999 18.667-18.999 26-7.334 7.333-15.667 13.333-25.003 18-10.001 4-20.668 6-32 6h-600v-84h597.999zM597.999 538.999l-367.999-368-59 60.002 368 366.999-224 2v85h369.002v-370.001l-86.003 1.003v222.997z"
        />
      </SvgIcon>
    );
  })
);
