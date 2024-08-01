import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatSize'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 512v128h384v-128h-128v-298h-128v298h-128zM384 854h554v-128h-212v-512h-128v512h-214v128z"
        />
      </SvgIcon>
    );
  })
);

export const FormatSize = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatSize'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 512v128h384v-128h-128v-298h-128v298h-128zM384 854h554v-128h-212v-512h-128v512h-214v128z"
        />
      </SvgIcon>
    );
  })
);
