import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DataUsage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 214c94 0 178 44 232 112l112-66c-78-106-202-174-344-174-236 0-426 190-426 426 0 222 168 402 384 424v-128c-144-20-256-146-256-296 0-166 132-298 298-298zM554 936c216-22 384-202 384-424 0-62-12-122-36-174l-112 66c12 34 20 70 20 108 0 150-112 276-256 296v128z"
        />
      </SvgIcon>
    );
  })
);

export const DataUsage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DataUsage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 214c94 0 178 44 232 112l112-66c-78-106-202-174-344-174-236 0-426 190-426 426 0 222 168 402 384 424v-128c-144-20-256-146-256-296 0-166 132-298 298-298zM554 936c216-22 384-202 384-424 0-62-12-122-36-174l-112 66c12 34 20 70 20 108 0 150-112 276-256 296v128z"
        />
      </SvgIcon>
    );
  })
);
