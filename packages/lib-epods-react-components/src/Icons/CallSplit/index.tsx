import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallSplit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 854l-98-98 226-226v-360h-84v324l-202 202-98-98v256h256zM598 854h256v-256l-98 98-124-124-60 60 124 124z"
        />
      </SvgIcon>
    );
  })
);

export const CallSplit = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallSplit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 854l-98-98 226-226v-360h-84v324l-202 202-98-98v256h256zM598 854h256v-256l-98 98-124-124-60 60 124 124z"
        />
      </SvgIcon>
    );
  })
);
