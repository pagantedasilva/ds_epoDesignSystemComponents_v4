import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 554v256h-256v-256h256zM810 214v256h-256v-256h256zM470 554v256h-256v-256h256zM470 214v256h-256v-256h256zM128 896h768v-768h-768v768z"
        />
      </SvgIcon>
    );
  })
);

export const BorderAll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 554v256h-256v-256h256zM810 214v256h-256v-256h256zM470 554v256h-256v-256h256zM470 214v256h-256v-256h256zM128 896h768v-768h-768v768z"
        />
      </SvgIcon>
    );
  })
);
