import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LooksTwo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 554v86c0 48-40 86-86 86h-170v-86h170v-86h-84c-46 0-86-36-86-84v-172h256v86h-170v86h84c46 0 86 36 86 84zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const LooksTwo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LooksTwo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 554v86c0 48-40 86-86 86h-170v-86h170v-86h-84c-46 0-86-36-86-84v-172h256v86h-170v86h84c46 0 86 36 86 84zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
