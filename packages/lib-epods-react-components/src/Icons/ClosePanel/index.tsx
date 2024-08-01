import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ClosePanel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M254.865 254.864v598.469h-84.197v-598.469c-0.002-0.186-0.004-0.408-0.004-0.632 0-23.36 9.576-44.484 25.020-59.656l0.010-0.010c14.63-14.504 34.668-23.564 56.824-23.894l0.062-0.002h600.741v84.197zM709.975 423.256l-224.141 1.138 367.5 368.070-59.162 59.162-368.070-367.5v222.437l-85.901 1.704v-369.776h369.776v84.761z"
        />
      </SvgIcon>
    );
  })
);

export const ClosePanel = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ClosePanel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M254.865 254.864v598.469h-84.197v-598.469c-0.002-0.186-0.004-0.408-0.004-0.632 0-23.36 9.576-44.484 25.020-59.656l0.010-0.010c14.63-14.504 34.668-23.564 56.824-23.894l0.062-0.002h600.741v84.197zM709.975 423.256l-224.141 1.138 367.5 368.070-59.162 59.162-368.070-367.5v222.437l-85.901 1.704v-369.776h369.776v84.761z"
        />
      </SvgIcon>
    );
  })
);
