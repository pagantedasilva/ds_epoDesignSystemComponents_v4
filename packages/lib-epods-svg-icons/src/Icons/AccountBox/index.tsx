import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountBox'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 298v-42h512v42c0 86-170 132-256 132s-256-46-256-132zM640 640c0 70-58 128-128 128s-128-58-128-128 58-128 128-128 128 58 128 128zM128 810c0 46 38 86 86 86h596c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596z"
        />
      </SvgIcon>
    );
  })
);

export const AccountBox = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountBox'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 298v-42h512v42c0 86-170 132-256 132s-256-46-256-132zM640 640c0 70-58 128-128 128s-128-58-128-128 58-128 128-128 128 58 128 128zM128 810c0 46 38 86 86 86h596c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596z"
        />
      </SvgIcon>
    );
  })
);
