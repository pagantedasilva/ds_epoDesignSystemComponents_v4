import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MusicVideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 384c0 70 58 128 128 128 14 0 28-4 42-8v264h214v-86h-128v-300c0-70-58-126-128-126s-128 58-128 128zM896 214v596h-768v-596h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const MusicVideo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MusicVideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 384c0 70 58 128 128 128 14 0 28-4 42-8v264h214v-86h-128v-300c0-70-58-126-128-126s-128 58-128 128zM896 214v596h-768v-596h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
