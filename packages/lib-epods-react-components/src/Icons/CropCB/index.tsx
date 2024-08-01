import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropCB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256v512h-596v-512h596zM810 854c46 0 86-40 86-86v-512c0-46-40-86-86-86h-596c-46 0-86 40-86 86v512c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const CropCB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropCB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256v512h-596v-512h596zM810 854c46 0 86-40 86-86v-512c0-46-40-86-86-86h-596c-46 0-86 40-86 86v512c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
