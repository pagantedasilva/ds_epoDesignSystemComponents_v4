import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LooksF'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640v86h-170c-46 0-86-38-86-86v-256c0-48 40-86 86-86h84c46 0 86 38 86 86v86c0 48-40 84-86 84h-84v86h170zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596zM470 384v86h84v-86h-84z"
        />
      </SvgIcon>
    );
  })
);

export const LooksF = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LooksF'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640v86h-170c-46 0-86-38-86-86v-256c0-48 40-86 86-86h84c46 0 86 38 86 86v86c0 48-40 84-86 84h-84v86h170zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596zM470 384v86h84v-86h-84z"
        />
      </SvgIcon>
    );
  })
);
