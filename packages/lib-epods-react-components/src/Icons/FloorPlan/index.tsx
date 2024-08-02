import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FloorPlan'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426.667 810.667v-213.333h-42.667v213.333h-170.667v-341.333h170.667v42.667h42.667v-213.333h-42.667v128h-170.667v-213.333h298.667v85.333h42.667v-85.333h256v85.333h85.333v-170.667h-768v768h768v-512h-85.333v213.333h-256v-213.333h-42.667v256h298.667v170.667h-384z"
        />
      </SvgIcon>
    );
  })
);

export const FloorPlan = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FloorPlan'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426.667 810.667v-213.333h-42.667v213.333h-170.667v-341.333h170.667v42.667h42.667v-213.333h-42.667v128h-170.667v-213.333h298.667v85.333h42.667v-85.333h256v85.333h85.333v-170.667h-768v768h768v-512h-85.333v213.333h-256v-213.333h-42.667v256h298.667v170.667h-384z"
        />
      </SvgIcon>
    );
  })
);
