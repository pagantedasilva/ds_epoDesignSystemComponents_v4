import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'QueuePlayNext'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M1024 256l-192-192-64 64 128 128-128 128 64 64zM554 598h128v-86h-128v-128h-84v128h-128v86h128v128h84v-128zM896 896c46 0 86-38 86-86v-340h-86v340h-768v-512h640v-84h-86v-86h-340v86h-214c-48 0-86 38-86 84v512c0 48 38 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const QueuePlayNext = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'QueuePlayNext'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M1024 256l-192-192-64 64 128 128-128 128 64 64zM554 598h128v-86h-128v-128h-84v128h-128v86h128v128h84v-128zM896 896c46 0 86-38 86-86v-340h-86v340h-768v-512h640v-84h-86v-86h-340v86h-214c-48 0-86 38-86 84v512c0 48 38 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
