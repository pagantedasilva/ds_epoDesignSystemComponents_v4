import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermContactCalendar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 213.334v42c0 86-170 132-256 132s-256-46-256-132v-42h512zM512 725.334c-70 0-128-58-128-128s58-128 128-128 128 58 128 128-58 128-128 128zM810 853.334c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h42v86h86v-86h340v86h86v-86h42z"
        />
      </SvgIcon>
    );
  })
);

export const PermContactCalendar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermContactCalendar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 213.334v42c0 86-170 132-256 132s-256-46-256-132v-42h512zM512 725.334c-70 0-128-58-128-128s58-128 128-128 128 58 128 128-58 128-128 128zM810 853.334c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h42v86h86v-86h340v86h86v-86h42z"
        />
      </SvgIcon>
    );
  })
);
