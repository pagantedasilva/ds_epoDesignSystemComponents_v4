import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlaylistAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 342v84h340v-84h-340zM768 426h170v-84h-170v-172h-86v172h-170v84h170v172h86v-172zM598 768v-86h-512v86h512zM598 598v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);

export const PlaylistAdd = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlaylistAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 342v84h340v-84h-340zM768 426h170v-84h-170v-172h-86v172h-170v84h170v172h86v-172zM598 768v-86h-512v86h512zM598 598v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);
