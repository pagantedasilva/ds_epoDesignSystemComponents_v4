import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Panorama'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M362 490l-148-192h596l-192 256-148-192zM982 256c0-46-40-86-86-86h-768c-46 0-86 40-86 86v512c0 46 40 86 86 86h768c46 0 86-40 86-86v-512z"
        />
      </SvgIcon>
    );
  })
);

export const Panorama = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Panorama'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M362 490l-148-192h596l-192 256-148-192zM982 256c0-46-40-86-86-86h-768c-46 0-86 40-86 86v512c0 46 40 86 86 86h768c46 0 86-40 86-86v-512z"
        />
      </SvgIcon>
    );
  })
);
