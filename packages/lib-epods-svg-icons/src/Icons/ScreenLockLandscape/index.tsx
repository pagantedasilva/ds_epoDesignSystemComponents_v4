import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenLockLandscape'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M460 598v-44h104v44c0 28-24 50-52 50s-52-22-52-50zM426 342c-24 0-42 18-42 42v128c0 24 18 42 42 42v44c0 46 38 84 86 84 46 0 86-36 86-84v-44c24 0 42-18 42-42v-128c0-24-18-42-42-42h-172zM810 298v428h-596v-428h596zM896 810c46 0 86-38 86-84v-428c0-46-40-84-86-84h-768c-46 0-86 38-86 84v428c0 46 40 84 86 84h768z"
        />
      </SvgIcon>
    );
  })
);

export const ScreenLockLandscape = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenLockLandscape'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M460 598v-44h104v44c0 28-24 50-52 50s-52-22-52-50zM426 342c-24 0-42 18-42 42v128c0 24 18 42 42 42v44c0 46 38 84 86 84 46 0 86-36 86-84v-44c24 0 42-18 42-42v-128c0-24-18-42-42-42h-172zM810 298v428h-596v-428h596zM896 810c46 0 86-38 86-84v-428c0-46-40-84-86-84h-768c-46 0-86 38-86 84v428c0 46 40 84 86 84h768z"
        />
      </SvgIcon>
    );
  })
);
