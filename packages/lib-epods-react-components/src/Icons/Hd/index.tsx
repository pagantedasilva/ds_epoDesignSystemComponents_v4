import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Hd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 448v128h86v-128h-86zM554 640v-256h172c24 0 42 18 42 42v172c0 24-18 42-42 42h-172zM470 384v256h-64v-106h-86v106h-64v-256h64v86h86v-86h64zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const Hd = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Hd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 448v128h86v-128h-86zM554 640v-256h172c24 0 42 18 42 42v172c0 24-18 42-42 42h-172zM470 384v256h-64v-106h-86v106h-64v-256h64v86h86v-86h64zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
