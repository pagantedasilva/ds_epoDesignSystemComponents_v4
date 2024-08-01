import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArtTrack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M448 384l-96 128-74-96-54 64-74-96h298zM512 640v-256c0-46-40-86-86-86h-256c-46 0-84 40-84 86v256c0 46 38 86 84 86h256c46 0 86-40 86-86zM598 298v86h340v-86h-340zM938 726v-86h-340v86h340zM938 470h-340v84h340v-84z"
        />
      </SvgIcon>
    );
  })
);

export const ArtTrack = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArtTrack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M448 384l-96 128-74-96-54 64-74-96h298zM512 640v-256c0-46-40-86-86-86h-256c-46 0-84 40-84 86v256c0 46 38 86 84 86h256c46 0 86-40 86-86zM598 298v86h340v-86h-340zM938 726v-86h-340v86h340zM938 470h-340v84h340v-84z"
        />
      </SvgIcon>
    );
  })
);
