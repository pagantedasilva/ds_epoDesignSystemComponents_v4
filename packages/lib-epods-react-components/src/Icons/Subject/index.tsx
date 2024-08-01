import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subject'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 810h684v-84h-684v84zM170 384v86h684v-86h-684zM854 640v-86h-684v86h684zM598 298v-84h-428v84h428z"
        />
      </SvgIcon>
    );
  })
);

export const Subject = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subject'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 810h684v-84h-684v84zM170 384v86h684v-86h-684zM854 640v-86h-684v86h684zM598 298v-84h-428v84h428z"
        />
      </SvgIcon>
    );
  })
);
