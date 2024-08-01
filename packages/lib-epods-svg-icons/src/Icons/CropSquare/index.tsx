import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropSquare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 256v512h-512v-512h512zM768 854c46 0 86-40 86-86v-512c0-46-40-86-86-86h-512c-46 0-86 40-86 86v512c0 46 40 86 86 86h512z"
        />
      </SvgIcon>
    );
  })
);

export const CropSquare = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropSquare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 256v512h-512v-512h512zM768 854c46 0 86-40 86-86v-512c0-46-40-86-86-86h-512c-46 0-86 40-86 86v512c0 46 40 86 86 86h512z"
        />
      </SvgIcon>
    );
  })
);
