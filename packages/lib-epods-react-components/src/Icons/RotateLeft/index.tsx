import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RotateLeft'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 850c168-20 300-164 300-338s-132-318-300-338v86c122 20 214 126 214 252s-92 232-214 252v-166l-194 190 194 194v-132zM302 242l62 62c32-24 68-38 106-44v-86c-60 8-118 30-168 68zM260 470c6-38 20-74 42-106l-60-60c-38 50-60 106-68 166h86zM304 660c-22-32-38-68-44-106h-86c8 60 32 116 70 166z"
        />
      </SvgIcon>
    );
  })
);

export const RotateLeft = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RotateLeft'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 850c168-20 300-164 300-338s-132-318-300-338v86c122 20 214 126 214 252s-92 232-214 252v-166l-194 190 194 194v-132zM302 242l62 62c32-24 68-38 106-44v-86c-60 8-118 30-168 68zM260 470c6-38 20-74 42-106l-60-60c-38 50-60 106-68 166h86zM304 660c-22-32-38-68-44-106h-86c8 60 32 116 70 166z"
        />
      </SvgIcon>
    );
  })
);
