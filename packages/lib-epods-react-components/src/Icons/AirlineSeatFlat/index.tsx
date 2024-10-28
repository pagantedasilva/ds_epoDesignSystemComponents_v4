import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatFlat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M304 508c-50-50-130-52-180-2s-52 130-2 180 130 52 180 2 52-130 2-180zM86 426h852v-84h-256v-86h-340v86h-256v84zM938 554v-84h-554v256h384c94 0 170-78 170-172z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatFlat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatFlat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M304 508c-50-50-130-52-180-2s-52 130-2 180 130 52 180 2 52-130 2-180zM86 426h852v-84h-256v-86h-340v86h-256v84zM938 554v-84h-554v256h384c94 0 170-78 170-172z"
        />
      </SvgIcon>
    );
  })
);
