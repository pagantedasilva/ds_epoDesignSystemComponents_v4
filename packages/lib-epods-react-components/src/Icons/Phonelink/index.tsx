import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Phonelink'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 298v300h-170v-300h170zM982 682c24 0 42-18 42-42v-426c0-24-18-44-42-44h-256c-24 0-44 20-44 44v426c0 24 20 42 44 42h256zM170 768v-470h428v-128h-598v128h86v470c0 46 38 86 84 86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);

export const Phonelink = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Phonelink'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 298v300h-170v-300h170zM982 682c24 0 42-18 42-42v-426c0-24-18-44-42-44h-256c-24 0-44 20-44 44v426c0 24 20 42 44 42h256zM170 768v-470h428v-128h-598v128h86v470c0 46 38 86 84 86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);
