import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberDvr'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 534v42c0 36-28 64-64 64h-150v-256h64v86h50l36-86h64l-38 90c22 10 38 34 38 60zM538 384l76 256h-64l-44-146-42 146h-64l74-256h64zM342 448v128c0 36-28 64-64 64h-150v-256h150c36 0 64 28 64 64zM896 896c48 0 86-38 86-86v-596c0-46-38-86-86-86h-768c-48 0-86 40-86 86v596c0 48 38 86 86 86h768zM192 576h86v-128h-86v128zM746 576h86v-42h-86v42z"
        />
      </SvgIcon>
    );
  })
);

export const FiberDvr = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberDvr'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 534v42c0 36-28 64-64 64h-150v-256h64v86h50l36-86h64l-38 90c22 10 38 34 38 60zM538 384l76 256h-64l-44-146-42 146h-64l74-256h64zM342 448v128c0 36-28 64-64 64h-150v-256h150c36 0 64 28 64 64zM896 896c48 0 86-38 86-86v-596c0-46-38-86-86-86h-768c-48 0-86 40-86 86v596c0 48 38 86 86 86h768zM192 576h86v-128h-86v128zM746 576h86v-42h-86v42z"
        />
      </SvgIcon>
    );
  })
);
