import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RvHookup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 938l128-128-128-128v86h-342v86h342v84zM768 426v128h-170v-128h170zM470 170c24 0 42 20 42 44s-18 42-42 42-44-18-44-42 20-44 44-44zM854 298h84v-84h-340c0-70-58-128-128-128s-128 58-128 128h-86c-46 0-86 38-86 84v128h300v128h-172v-84l-128 128 128 128v-86h470c46 0 86-40 86-86v-256z"
        />
      </SvgIcon>
    );
  })
);

export const RvHookup = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RvHookup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 938l128-128-128-128v86h-342v86h342v84zM768 426v128h-170v-128h170zM470 170c24 0 42 20 42 44s-18 42-42 42-44-18-44-42 20-44 44-44zM854 298h84v-84h-340c0-70-58-128-128-128s-128 58-128 128h-86c-46 0-86 38-86 84v128h300v128h-172v-84l-128 128 128 128v-86h470c46 0 86-40 86-86v-256z"
        />
      </SvgIcon>
    );
  })
);
