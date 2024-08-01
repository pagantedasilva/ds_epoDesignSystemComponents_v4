import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DragHandle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 384v86h684v-86h-684zM854 640v-86h-684v86h684z"
        />
      </SvgIcon>
    );
  })
);

export const DragHandle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DragHandle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 384v86h684v-86h-684zM854 640v-86h-684v86h684z"
        />
      </SvgIcon>
    );
  })
);
