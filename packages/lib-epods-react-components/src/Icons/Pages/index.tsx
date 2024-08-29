import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pages'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896c46 0 86-40 86-86v-256h-214l44 172-172-44v214h256zM726 298l-44 172h214v-256c0-46-40-86-86-86h-256v214zM342 470l-44-172 172 44v-214h-256c-46 0-86 40-86 86v256h214zM128 810c0 46 40 86 86 86h256v-214l-172 44 44-172h-214v256z"
        />
      </SvgIcon>
    );
  })
);

export const Pages = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pages'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896c46 0 86-40 86-86v-256h-214l44 172-172-44v214h256zM726 298l-44 172h214v-256c0-46-40-86-86-86h-256v214zM342 470l-44-172 172 44v-214h-256c-46 0-86 40-86 86v256h214zM128 810c0 46 40 86 86 86h256v-214l-172 44 44-172h-214v256z"
        />
      </SvgIcon>
    );
  })
);
