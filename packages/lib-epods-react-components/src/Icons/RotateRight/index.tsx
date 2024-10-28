import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RotateRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M720 364c24 32 38 68 44 106h86c-8-60-30-116-68-166zM554 260c38 6 74 20 106 44l62-62c-50-38-108-60-168-68v86zM850 554h-86c-6 38-20 74-44 106l62 60c38-50 60-106 68-166zM664 788l-194-190v166c-122-20-214-126-214-252s92-232 214-252v-86c-168 20-300 164-300 338s132 318 300 338v132z"
        />
      </SvgIcon>
    );
  })
);

export const RotateRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RotateRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M720 364c24 32 38 68 44 106h86c-8-60-30-116-68-166zM554 260c38 6 74 20 106 44l62-62c-50-38-108-60-168-68v86zM850 554h-86c-6 38-20 74-44 106l62 60c38-50 60-106 68-166zM664 788l-194-190v166c-122-20-214-126-214-252s92-232 214-252v-86c-168 20-300 164-300 338s132 318 300 338v132z"
        />
      </SvgIcon>
    );
  })
);
