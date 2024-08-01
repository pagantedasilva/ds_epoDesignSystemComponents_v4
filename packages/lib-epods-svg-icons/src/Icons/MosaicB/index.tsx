import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MosaicB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896v-768h768v768h-768zM469.333 213.333h-256v256h256v-256zM469.333 554.667h-256v256h256v-256zM810.667 213.333h-256v256h256v-256zM810.667 554.667h-256v256h256v-256z"
        />
      </SvgIcon>
    );
  })
);

export const MosaicB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MosaicB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896v-768h768v768h-768zM469.333 213.333h-256v256h256v-256zM469.333 554.667h-256v256h256v-256zM810.667 213.333h-256v256h256v-256zM810.667 554.667h-256v256h256v-256z"
        />
      </SvgIcon>
    );
  })
);
