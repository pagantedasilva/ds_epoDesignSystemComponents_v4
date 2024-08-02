import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalActivity'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M664 308l-46 174 140 116-180 10-66 168-66-168-182-10 142-116-46-174 152 98zM854 512c0-46 38-86 84-86v-170c0-46-38-86-84-86h-684c-46 0-84 40-84 86v170c48 0 84 40 84 86s-38 86-84 86v170c0 46 38 86 84 86h684c46 0 84-40 84-86v-170c-46 0-84-40-84-86z"
        />
      </SvgIcon>
    );
  })
);

export const LocalActivity = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalActivity'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M664 308l-46 174 140 116-180 10-66 168-66-168-182-10 142-116-46-174 152 98zM854 512c0-46 38-86 84-86v-170c0-46-38-86-84-86h-684c-46 0-84 40-84 86v170c48 0 84 40 84 86s-38 86-84 86v170c0 46 38 86 84 86h684c46 0 84-40 84-86v-170c-46 0-84-40-84-86z"
        />
      </SvgIcon>
    );
  })
);
