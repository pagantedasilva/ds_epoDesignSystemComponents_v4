import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CashMultiple'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M213.333 768h768v-512h-768v512zM597.333 640c70.692 0 128-57.308 128-128v0c0-70.692-57.308-128-128-128v0c-70.692 0-128 57.308-128 128v0c0 70.692 57.308 128 128 128v0zM384 682.667c0-47.128-38.205-85.333-85.333-85.333v0-170.667c47.128 0 85.333-38.205 85.333-85.333v0h426.667c0 47.128 38.205 85.333 85.333 85.333v0 170.667c-47.128 0-85.333 38.205-85.333 85.333v0h-426.667zM42.667 597.333h85.333v-426.667h682.667v-85.333h-768v512z"
        />
      </SvgIcon>
    );
  })
);

export const CashMultiple = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CashMultiple'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M213.333 768h768v-512h-768v512zM597.333 640c70.692 0 128-57.308 128-128v0c0-70.692-57.308-128-128-128v0c-70.692 0-128 57.308-128 128v0c0 70.692 57.308 128 128 128v0zM384 682.667c0-47.128-38.205-85.333-85.333-85.333v0-170.667c47.128 0 85.333-38.205 85.333-85.333v0h426.667c0 47.128 38.205 85.333 85.333 85.333v0 170.667c-47.128 0-85.333 38.205-85.333 85.333v0h-426.667zM42.667 597.333h85.333v-426.667h682.667v-85.333h-768v512z"
        />
      </SvgIcon>
    );
  })
);
