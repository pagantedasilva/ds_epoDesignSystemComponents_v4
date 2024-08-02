import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PriorityHigh'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 896h172v-512h-172v512zM426 214c0 48 38 84 86 84s86-36 86-84-38-86-86-86-86 38-86 86z"
        />
      </SvgIcon>
    );
  })
);

export const PriorityHigh = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PriorityHigh'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 896h172v-512h-172v512zM426 214c0 48 38 84 86 84s86-36 86-84-38-86-86-86-86 38-86 86z"
        />
      </SvgIcon>
    );
  })
);
