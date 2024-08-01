import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GolfCourse'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 772l-256-132v-386c122-6 212-42 212-84 0-46-114-84-256-84s-256 38-256 84c0 32 52 60 128 74v-74h86v768zM768 192c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64z"
        />
      </SvgIcon>
    );
  })
);

export const GolfCourse = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GolfCourse'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 772l-256-132v-386c122-6 212-42 212-84 0-46-114-84-256-84s-256 38-256 84c0 32 52 60 128 74v-74h86v768zM768 192c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64z"
        />
      </SvgIcon>
    );
  })
);
