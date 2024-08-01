import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsCell'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 342v512h-340v-512h340zM682 1024c46 0 86-40 86-86v-682c0-46-40-86-86-86h-340c-46 0-86 40-86 86v682c0 46 40 86 86 86h340zM640 0v86h86v-86h-86zM470 0v86h84v-86h-84zM298 0v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsCell = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsCell'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 342v512h-340v-512h340zM682 1024c46 0 86-40 86-86v-682c0-46-40-86-86-86h-340c-46 0-86 40-86 86v682c0 46 40 86 86 86h340zM640 0v86h86v-86h-86zM470 0v86h84v-86h-84zM298 0v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
