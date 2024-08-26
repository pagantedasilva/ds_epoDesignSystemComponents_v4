import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsBoat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 768v-170l256 84 256-84v170h-512zM168 214l-80 284c-9.564 28.693 7.98 47.327 28 54l54 18v198c0 46 40 86 86 86h128v128h256v-128h128c46 0 86-40 86-86v-198l54-18c20.040-6.68 37.574-25.277 28-54l-80-284h-2c-68 0-130 36-172 84-42-48-102-84-170-84s-128 36-170 84c-42-48-104-84-172-84h-2zM854 128h84v-86h-84c-58 0-118 14-172 42-108-56-232-56-340 0-54-28-114-42-172-42h-84v86h84c60 0 120 20 172 56 104-72 236-72 340 0 52-36 112-56 172-56z"
        />
      </SvgIcon>
    );
  })
);

export const DirectionsBoat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsBoat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 768v-170l256 84 256-84v170h-512zM168 214l-80 284c-9.564 28.693 7.98 47.327 28 54l54 18v198c0 46 40 86 86 86h128v128h256v-128h128c46 0 86-40 86-86v-198l54-18c20.040-6.68 37.574-25.277 28-54l-80-284h-2c-68 0-130 36-172 84-42-48-102-84-170-84s-128 36-170 84c-42-48-104-84-172-84h-2zM854 128h84v-86h-84c-58 0-118 14-172 42-108-56-232-56-340 0-54-28-114-42-172-42h-84v86h84c60 0 120 20 172 56 104-72 236-72 340 0 52-36 112-56 172-56z"
        />
      </SvgIcon>
    );
  })
);
