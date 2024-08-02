import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LowPriority'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 534c0 152 124 276 276 276h150v-84h-150c-106 0-192-86-192-192s86-192 192-192h22v84l128-128-128-128v86h-22c-152 0-276 126-276 278zM598 342h340v-86h-340v86zM598 576h340v-86h-340v86zM598 810h340v-84h-340v84z"
        />
      </SvgIcon>
    );
  })
);

export const LowPriority = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LowPriority'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 534c0 152 124 276 276 276h150v-84h-150c-106 0-192-86-192-192s86-192 192-192h22v84l128-128-128-128v86h-22c-152 0-276 126-276 278zM598 342h340v-86h-340v86zM598 576h340v-86h-340v86zM598 810h340v-84h-340v84z"
        />
      </SvgIcon>
    );
  })
);
