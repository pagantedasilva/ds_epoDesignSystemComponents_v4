import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenLockRotation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M716 918v-22h146v22c0 40-32 72-72 72s-74-32-74-72zM682 640c-24 0-42 18-42 42v172c0 24 18 42 42 42v22c0 58 50 106 108 106s106-48 106-106v-22c24 0 42-18 42-42v-172c0-24-18-42-42-42h-214zM362 150l56 56 162-162-28-2c-268 0-488 208-510 470h64c16-160 116-296 256-362zM992 480c26-24 26-66 0-92l-272-270c-24-26-64-26-90 0l-512 512c-26 24-26 64 0 90l270 272c24 26 66 26 92 0l104-104-60-60-90 88-242-240 484-484 240 242-94 94 60 60z"
        />
      </SvgIcon>
    );
  })
);

export const ScreenLockRotation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenLockRotation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M716 918v-22h146v22c0 40-32 72-72 72s-74-32-74-72zM682 640c-24 0-42 18-42 42v172c0 24 18 42 42 42v22c0 58 50 106 108 106s106-48 106-106v-22c24 0 42-18 42-42v-172c0-24-18-42-42-42h-214zM362 150l56 56 162-162-28-2c-268 0-488 208-510 470h64c16-160 116-296 256-362zM992 480c26-24 26-66 0-92l-272-270c-24-26-64-26-90 0l-512 512c-26 24-26 64 0 90l270 272c24 26 66 26 92 0l104-104-60-60-90 88-242-240 484-484 240 242-94 94 60 60z"
        />
      </SvgIcon>
    );
  })
);
