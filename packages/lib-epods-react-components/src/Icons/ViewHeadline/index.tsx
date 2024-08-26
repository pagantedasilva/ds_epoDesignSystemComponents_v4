import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewHeadline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 810h684v-84h-684v84zM170 554v86h684v-86h-684zM170 214v84h684v-84h-684zM170 384v86h684v-86h-684z"
        />
      </SvgIcon>
    );
  })
);

export const ViewHeadline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewHeadline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 810h684v-84h-684v84zM170 554v86h684v-86h-684zM170 214v84h684v-84h-684zM170 384v86h684v-86h-684z"
        />
      </SvgIcon>
    );
  })
);
