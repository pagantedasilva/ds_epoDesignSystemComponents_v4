import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrendingFlat'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M938 512l-170-170v128h-640v84h640v128z" />
      </SvgIcon>
    );
  })
);

export const TrendingFlat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrendingFlat'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M938 512l-170-170v128h-640v84h640v128z" />
      </SvgIcon>
    );
  })
);
