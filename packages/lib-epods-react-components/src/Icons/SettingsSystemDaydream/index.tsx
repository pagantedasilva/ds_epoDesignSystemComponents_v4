import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsSystemDaydream'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 212v600h-768v-600h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768zM384 342c-70 0-128 58-128 128 0 66 50 120 114 126h8c24 50 74 86 134 86 76 0 138-56 148-128h2c58 0 106-48 106-106s-48-106-106-106h-278z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsSystemDaydream = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsSystemDaydream'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 212v600h-768v-600h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768zM384 342c-70 0-128 58-128 128 0 66 50 120 114 126h8c24 50 74 86 134 86 76 0 138-56 148-128h2c58 0 106-48 106-106s-48-106-106-106h-278z"
        />
      </SvgIcon>
    );
  })
);
