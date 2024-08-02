import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BusinessCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 726v84h-172v-84h172zM854 726c46 0 84-40 84-86v-128c0-46-38-86-84-86h-256v86h-172v-86h-256c-48 0-84 38-84 86v128c0 46 38 86 84 86h170v84l86 86h170l86-86v-84h172zM426 342h172v42h298v-170c0-48-38-86-86-86h-596c-48 0-86 38-86 86v170h298v-42z"
        />
      </SvgIcon>
    );
  })
);

export const BusinessCenter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BusinessCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 726v84h-172v-84h172zM854 726c46 0 84-40 84-86v-128c0-46-38-86-84-86h-256v86h-172v-86h-256c-48 0-84 38-84 86v128c0 46 38 86 84 86h170v84l86 86h170l86-86v-84h172zM426 342h172v42h298v-170c0-48-38-86-86-86h-596c-48 0-86 38-86 86v170h298v-42z"
        />
      </SvgIcon>
    );
  })
);
