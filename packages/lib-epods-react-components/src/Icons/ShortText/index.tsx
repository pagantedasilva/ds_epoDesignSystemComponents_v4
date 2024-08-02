import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShortText'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 470h428v-86h-428v86zM170 640h684v-86h-684v86z"
        />
      </SvgIcon>
    );
  })
);

export const ShortText = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShortText'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 470h428v-86h-428v86zM170 640h684v-86h-684v86z"
        />
      </SvgIcon>
    );
  })
);
