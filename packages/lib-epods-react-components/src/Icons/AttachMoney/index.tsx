import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AttachMoney'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M504 558c96-26 200-64 200-186 0-88-66-136-150-152v-92h-128v92c-82 18-150 70-156 164h94c4-50 38-90 126-90 94 0 116 46 116 76 0 40-22 78-128 104-120 28-200 78-200 176 0 82 66 136 148 154v92h128v-94c90-22 136-88 138-162h-94c-2 54-32 90-108 90-72 0-114-34-114-80 0-40 32-66 128-92z"
        />
      </SvgIcon>
    );
  })
);

export const AttachMoney = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AttachMoney'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M504 558c96-26 200-64 200-186 0-88-66-136-150-152v-92h-128v92c-82 18-150 70-156 164h94c4-50 38-90 126-90 94 0 116 46 116 76 0 40-22 78-128 104-120 28-200 78-200 176 0 82 66 136 148 154v92h128v-94c90-22 136-88 138-162h-94c-2 54-32 90-108 90-72 0-114-34-114-80 0-40 32-66 128-92z"
        />
      </SvgIcon>
    );
  })
);
