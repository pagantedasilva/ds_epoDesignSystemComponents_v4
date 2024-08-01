import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalCafe'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 128v86h768v-86h-768zM854 682v128h-86v-128h86zM854 896c48 0 84-38 84-86v-128c0-48-36-84-84-84h-86v-128c0-94-76-172-170-172h-256c-94 0-172 78-172 172v426h684z"
        />
      </SvgIcon>
    );
  })
);

export const LocalCafe = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalCafe'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 128v86h768v-86h-768zM854 682v128h-86v-128h86zM854 896c48 0 84-38 84-86v-128c0-48-36-84-84-84h-86v-128c0-94-76-172-170-172h-256c-94 0-172 78-172 172v426h684z"
        />
      </SvgIcon>
    );
  })
);
