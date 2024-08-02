import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Help'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M642 544c24 24 40 58 40 96 0 94-76 170-170 170s-170-76-170-170h84c0 46 40 86 86 86s86-40 86-86c0-24-10-44-26-60l-52-54c-30-32-50-74-50-120v-22h84c0 64 20 88 50 120zM554 214v84h-84v-84h84zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const Help = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Help'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M642 544c24 24 40 58 40 96 0 94-76 170-170 170s-170-76-170-170h84c0 46 40 86 86 86s86-40 86-86c0-24-10-44-26-60l-52-54c-30-32-50-74-50-120v-22h84c0 64 20 88 50 120zM554 214v84h-84v-84h84zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
