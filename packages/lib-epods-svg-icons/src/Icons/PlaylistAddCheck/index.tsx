import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlaylistAddCheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M918 534l64-64-298-300-194 192 64 64 130-128zM86 342v84h340v-84h-340zM598 768v-86h-512v86h512zM598 598v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);

export const PlaylistAddCheck = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlaylistAddCheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M918 534l64-64-298-300-194 192 64 64 130-128zM86 342v84h340v-84h-340zM598 768v-86h-512v86h512zM598 598v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);
