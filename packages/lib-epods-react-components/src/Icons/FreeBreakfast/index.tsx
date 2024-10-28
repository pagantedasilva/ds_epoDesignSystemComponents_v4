import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FreeBreakfast'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 214h684v-86h-684v86zM854 682v128h-86v-128h86zM854 896c48 0 84-38 84-86v-128c0-46-36-84-84-84h-86v-128c0-94-76-172-170-172h-256c-94 0-172 78-172 172v426h684z"
        />
      </SvgIcon>
    );
  })
);

export const FreeBreakfast = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FreeBreakfast'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 214h684v-86h-684v86zM854 682v128h-86v-128h86zM854 896c48 0 84-38 84-86v-128c0-46-36-84-84-84h-86v-128c0-94-76-172-170-172h-256c-94 0-172 78-172 172v426h684z"
        />
      </SvgIcon>
    );
  })
);
