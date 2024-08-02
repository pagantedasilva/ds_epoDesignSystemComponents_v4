import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HighQuality'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 448v128h86v-128h-86zM768 426v172c0 24-18 42-42 42h-128c-24 0-44-18-44-42v-172c0-24 20-42 44-42h32v-64h64v64h32c24 0 42 18 42 42zM470 384v256h-64v-106h-86v106h-64v-256h64v86h86v-86h64zM810 854c46 0 86-40 86-86v-512c0-46-40-86-86-86h-596c-48 0-86 40-86 86v512c0 46 38 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const HighQuality = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HighQuality'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 448v128h86v-128h-86zM768 426v172c0 24-18 42-42 42h-128c-24 0-44-18-44-42v-172c0-24 20-42 44-42h32v-64h64v64h32c24 0 42 18 42 42zM470 384v256h-64v-106h-86v106h-64v-256h64v86h86v-86h64zM810 854c46 0 86-40 86-86v-512c0-46-40-86-86-86h-596c-48 0-86 40-86 86v512c0 46 38 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
