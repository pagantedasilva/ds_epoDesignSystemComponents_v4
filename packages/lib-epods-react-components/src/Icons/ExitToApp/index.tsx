import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExitToApp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v170h86v-170h596v596h-596v-170h-86v170c0 46 38 86 86 86h596zM430 358l110 112h-412v84h412l-110 112 60 60 214-214-214-214z"
        />
      </SvgIcon>
    );
  })
);

export const ExitToApp = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExitToApp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v170h86v-170h596v596h-596v-170h-86v170c0 46 38 86 86 86h596zM430 358l110 112h-412v84h412l-110 112 60 60 214-214-214-214z"
        />
      </SvgIcon>
    );
  })
);
