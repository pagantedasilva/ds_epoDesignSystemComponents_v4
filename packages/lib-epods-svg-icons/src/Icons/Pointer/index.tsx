import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pointer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M416.344 242.312l113.481 113.481 185.617-185.128 137.89 137.89-185.128 185.617 113.416 113.416-610.955 245.743 245.673-611.025z"
        />
      </SvgIcon>
    );
  })
);

export const Pointer = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pointer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M416.344 242.312l113.481 113.481 185.617-185.128 137.89 137.89-185.128 185.617 113.416 113.416-610.955 245.743 245.673-611.025z"
        />
      </SvgIcon>
    );
  })
);
