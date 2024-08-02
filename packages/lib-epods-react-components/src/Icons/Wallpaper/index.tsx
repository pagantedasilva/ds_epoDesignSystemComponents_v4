import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wallpaper'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 470v-300h300v-84h-300c-46 0-84 38-84 84v300h84zM854 170v300h84v-300c0-46-38-84-84-84h-300v84h300zM854 938c46 0 84-38 84-84v-300h-84v300h-300v84h300zM726 662c0-36-28-64-64-64s-64 28-64 64 28 64 64 64 64-28 64-64zM426 470l128-158 86 114 128-170h-512zM170 854v-300h-84v300c0 46 38 84 84 84h300v-84h-300z"
        />
      </SvgIcon>
    );
  })
);

export const Wallpaper = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wallpaper'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 470v-300h300v-84h-300c-46 0-84 38-84 84v300h84zM854 170v300h84v-300c0-46-38-84-84-84h-300v84h300zM854 938c46 0 84-38 84-84v-300h-84v300h-300v84h300zM726 662c0-36-28-64-64-64s-64 28-64 64 28 64 64 64 64-28 64-64zM426 470l128-158 86 114 128-170h-512zM170 854v-300h-84v300c0 46 38 84 84 84h300v-84h-300z"
        />
      </SvgIcon>
    );
  })
);
