import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Scanner'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v86h-426v-86h426zM298 298v86h-84v-86h84zM844 568c30-8 52-44 52-78v-234c0-46-40-86-86-86h-596c-46 0-86 40-86 86v170c0 46 40 86 86 86h536l-600 218 30 80z"
        />
      </SvgIcon>
    );
  })
);

export const Scanner = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Scanner'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v86h-426v-86h426zM298 298v86h-84v-86h84zM844 568c30-8 52-44 52-78v-234c0-46-40-86-86-86h-596c-46 0-86 40-86 86v170c0 46 40 86 86 86h536l-600 218 30 80z"
        />
      </SvgIcon>
    );
  })
);
