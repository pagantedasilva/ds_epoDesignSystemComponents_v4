import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberPin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 384v256h-54v-150l-106 150h-54v-256h54v150l108-150h52zM534 384v256h-64v-256h64zM384 534v42c0 36-28 64-64 64h-150v-256h64v86h86c36 0 64 28 64 64zM854 854c48 0 84-38 84-86v-512c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h684zM234 576h86v-42h-86v42z"
        />
      </SvgIcon>
    );
  })
);

export const FiberPin = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberPin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 384v256h-54v-150l-106 150h-54v-256h54v150l108-150h52zM534 384v256h-64v-256h64zM384 534v42c0 36-28 64-64 64h-150v-256h64v86h86c36 0 64 28 64 64zM854 854c48 0 84-38 84-86v-512c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h684zM234 576h86v-42h-86v42z"
        />
      </SvgIcon>
    );
  })
);
