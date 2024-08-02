import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Casino'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 640c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM704 256c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM320 640c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM320 256c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const Casino = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Casino'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 640c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM704 256c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM320 640c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM320 256c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
