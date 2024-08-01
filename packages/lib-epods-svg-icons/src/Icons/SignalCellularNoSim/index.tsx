import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalCellularNoSim'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M156 858l746-744-56-56-80 82c-12-6-26-12-40-12h-428c-46 0-84 40-84 86v478l-112 112zM810 810v-498l-484 484 100 100h300c46 0 84-40 84-86z"
        />
      </SvgIcon>
    );
  })
);

export const SignalCellularNoSim = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalCellularNoSim'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M156 858l746-744-56-56-80 82c-12-6-26-12-40-12h-428c-46 0-84 40-84 86v478l-112 112zM810 810v-498l-484 484 100 100h300c46 0 84-40 84-86z"
        />
      </SvgIcon>
    );
  })
);
