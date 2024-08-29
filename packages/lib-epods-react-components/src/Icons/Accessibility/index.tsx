import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Accessibility'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 640h-256v-554h-86v256h-84v-256h-86v554h-256v86h768v-86zM512 938c46 0 86-38 86-84s-40-86-86-86-86 40-86 86 40 84 86 84z"
        />
      </SvgIcon>
    );
  })
);

export const Accessibility = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Accessibility'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 640h-256v-554h-86v256h-84v-256h-86v554h-256v86h768v-86zM512 938c46 0 86-38 86-84s-40-86-86-86-86 40-86 86 40 84 86 84z"
        />
      </SvgIcon>
    );
  })
);
