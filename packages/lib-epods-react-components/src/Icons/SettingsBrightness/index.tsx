import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsBrightness'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 640v-256c70 0 128 58 128 128s-58 128-128 128zM342 342v106l-64 64 64 64v106h106l64 64 64-64h106v-106l64-64-64-64v-106h-106l-64-64-64 64h-106zM896 212v600h-768v-600h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsBrightness = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsBrightness'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 640v-256c70 0 128 58 128 128s-58 128-128 128zM342 342v106l-64 64 64 64v106h106l64 64 64-64h106v-106l64-64-64-64v-106h-106l-64-64-64 64h-106zM896 212v600h-768v-600h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
