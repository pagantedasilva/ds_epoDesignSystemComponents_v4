import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropGE'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 384v256h-596v-256h596zM810 726c46 0 86-40 86-86v-256c0-46-40-86-86-86h-596c-46 0-86 40-86 86v256c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const CropGE = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropGE'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 384v256h-596v-256h596zM810 726c46 0 86-40 86-86v-256c0-46-40-86-86-86h-596c-46 0-86 40-86 86v256c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
