import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewStream'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 810h726v-256h-726v256zM170 256v256h726v-256h-726z"
        />
      </SvgIcon>
    );
  })
);

export const ViewStream = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewStream'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 810h726v-256h-726v256zM170 256v256h726v-256h-726z"
        />
      </SvgIcon>
    );
  })
);
