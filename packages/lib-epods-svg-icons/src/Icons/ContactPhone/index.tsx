import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContactPhone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M762 426c-10 26-16 56-16 86s6 60 16 86h70l64 84-84 86c-56-42-98-100-118-170-8-28-12-56-12-86s4-58 12-86c20-68 62-128 118-170l84 86-64 84h-70zM598 256v42c0 86-170 132-256 132s-256-46-256-132v-42h512zM342 768c-70 0-128-58-128-128s58-128 128-128 128 58 128 128-58 128-128 128zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-852c-46 0-86 40-86 86v596c0 46 40 86 86 86h852z"
        />
      </SvgIcon>
    );
  })
);

export const ContactPhone = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContactPhone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M762 426c-10 26-16 56-16 86s6 60 16 86h70l64 84-84 86c-56-42-98-100-118-170-8-28-12-56-12-86s4-58 12-86c20-68 62-128 118-170l84 86-64 84h-70zM598 256v42c0 86-170 132-256 132s-256-46-256-132v-42h512zM342 768c-70 0-128-58-128-128s58-128 128-128 128 58 128 128-58 128-128 128zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-852c-46 0-86 40-86 86v596c0 46 40 86 86 86h852z"
        />
      </SvgIcon>
    );
  })
);
