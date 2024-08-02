import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AlertRhombus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 938.667c-21.333 0-42.667-8.107-60.16-25.173l-341.333-341.333c-33.707-33.28-33.707-87.040 0-120.32l341.333-341.333c33.28-33.707 87.040-33.707 120.32 0l341.333 341.333c33.707 33.28 33.707 87.040 0 120.32l-341.333 341.333c-17.493 17.067-38.827 25.173-60.16 25.173zM469.333 725.333h85.333v-256h-85.333v256zM469.333 384h85.333v-85.333h-85.333v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const AlertRhombus = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AlertRhombus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 938.667c-21.333 0-42.667-8.107-60.16-25.173l-341.333-341.333c-33.707-33.28-33.707-87.040 0-120.32l341.333-341.333c33.28-33.707 87.040-33.707 120.32 0l341.333 341.333c33.707 33.28 33.707 87.040 0 120.32l-341.333 341.333c-17.493 17.067-38.827 25.173-60.16 25.173zM469.333 725.333h85.333v-256h-85.333v256zM469.333 384h85.333v-85.333h-85.333v85.333z"
        />
      </SvgIcon>
    );
  })
);
