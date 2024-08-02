import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallMade'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 810h426v-426h-84v282l-496-496-60 60 496 496h-282v84z"
        />
      </SvgIcon>
    );
  })
);

export const CallMade = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallMade'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 810h426v-426h-84v282l-496-496-60 60 496 496h-282v84z"
        />
      </SvgIcon>
    );
  })
);
