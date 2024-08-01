import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertPhoto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M362 448l-148-192h596l-192 256-148-192zM896 214c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596c46 0 86-40 86-86v-596z"
        />
      </SvgIcon>
    );
  })
);

export const InsertPhoto = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertPhoto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M362 448l-148-192h596l-192 256-148-192zM896 214c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596c46 0 86-40 86-86v-596z"
        />
      </SvgIcon>
    );
  })
);
