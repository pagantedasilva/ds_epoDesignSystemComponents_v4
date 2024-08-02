import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cross'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M448 938.667h128v-256h234.667v-128h-234.667v-469.333h-128v469.333h-234.667v128h234.667v256z"
        />
      </SvgIcon>
    );
  })
);

export const Cross = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cross'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M448 938.667h128v-256h234.667v-128h-234.667v-469.333h-128v469.333h-234.667v128h234.667v256z"
        />
      </SvgIcon>
    );
  })
);
