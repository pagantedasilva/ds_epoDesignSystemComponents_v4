import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gavel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M164 620l240-242-120-120-242 240zM526 982l240-242-120-120-242 240zM224 680l120 120 604-604-120-120zM42 128h512v-86h-512v86z"
        />
      </SvgIcon>
    );
  })
);

export const Gavel = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gavel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M164 620l240-242-120-120-242 240zM526 982l240-242-120-120-242 240zM224 680l120 120 604-604-120-120zM42 128h512v-86h-512v86z"
        />
      </SvgIcon>
    );
  })
);
