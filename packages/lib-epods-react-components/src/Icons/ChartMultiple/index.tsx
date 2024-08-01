import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChartMultiple'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 341.333v-85.333h-682.667v682.667h85.333v-493.653l243.627 384 134.827-90.027 103.253 103.253 60.587-60.587-152.747-154.027-121.173 80.64-233.387-366.933zM170.667 170.667v682.667h-85.333v-768h853.333v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const ChartMultiple = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChartMultiple'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 341.333v-85.333h-682.667v682.667h85.333v-493.653l243.627 384 134.827-90.027 103.253 103.253 60.587-60.587-152.747-154.027-121.173 80.64-233.387-366.933zM170.667 170.667v682.667h-85.333v-768h853.333v85.333z"
        />
      </SvgIcon>
    );
  })
);
