import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenLockPortrait'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v596h-428v-596h428zM726 982c46 0 84-40 84-86v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86h428zM460 598v-44h104v44c0 28-24 50-52 50s-52-22-52-50zM426 342c-24 0-42 18-42 42v128c0 24 18 42 42 42v44c0 46 38 84 86 84 46 0 86-36 86-84v-44c24 0 42-18 42-42v-128c0-24-18-42-42-42h-172z"
        />
      </SvgIcon>
    );
  })
);

export const ScreenLockPortrait = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenLockPortrait'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v596h-428v-596h428zM726 982c46 0 84-40 84-86v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86h428zM460 598v-44h104v44c0 28-24 50-52 50s-52-22-52-50zM426 342c-24 0-42 18-42 42v128c0 24 18 42 42 42v44c0 46 38 84 86 84 46 0 86-36 86-84v-44c24 0 42-18 42-42v-128c0-24-18-42-42-42h-172z"
        />
      </SvgIcon>
    );
  })
);
