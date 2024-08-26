import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GroupAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 470c86 0 256-42 256-128v-86h-512v86c0 86 170 128 256 128zM838 462c86-14 186-54 186-120v-86h-128v86c0 50-22 88-58 120zM554 554c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128zM768 554c-14 0-26 2-38 6 24 34 38 76 38 122s-14 88-38 122c12 4 24 6 38 6 70 0 128-58 128-128s-58-128-128-128zM342 598v-86h-128v-128h-86v128h-128v86h128v128h86v-128h128z"
        />
      </SvgIcon>
    );
  })
);

export const GroupAdd = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GroupAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 470c86 0 256-42 256-128v-86h-512v86c0 86 170 128 256 128zM838 462c86-14 186-54 186-120v-86h-128v86c0 50-22 88-58 120zM554 554c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128zM768 554c-14 0-26 2-38 6 24 34 38 76 38 122s-14 88-38 122c12 4 24 6 38 6 70 0 128-58 128-128s-58-128-128-128zM342 598v-86h-128v-128h-86v128h-128v86h128v128h86v-128h128z"
        />
      </SvgIcon>
    );
  })
);
