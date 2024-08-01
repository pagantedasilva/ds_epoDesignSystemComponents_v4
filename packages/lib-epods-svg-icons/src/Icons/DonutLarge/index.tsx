import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DonutLarge'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 216c128 18 238 126 256 254h128c-20-214-170-364-384-384v130zM810 554c-18 128-128 236-256 254v130c214-20 364-170 384-384h-128zM470 808c-128-20-256-146-256-296s128-276 256-296v-130c-214 22-384 204-384 426s170 404 384 426v-130z"
        />
      </SvgIcon>
    );
  })
);

export const DonutLarge = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DonutLarge'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 216c128 18 238 126 256 254h128c-20-214-170-364-384-384v130zM810 554c-18 128-128 236-256 254v130c214-20 364-170 384-384h-128zM470 808c-128-20-256-146-256-296s128-276 256-296v-130c-214 22-384 204-384 426s170 404 384 426v-130z"
        />
      </SvgIcon>
    );
  })
);
