import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554.667 640h234.667l-234.667 234.667v-234.667zM256 938.667h341.333l256-256v-512c0-47.128-38.205-85.333-85.333-85.333v0h-512c-47.36 0-85.333 38.4-85.333 85.333v682.667c0 47.36 37.973 85.333 85.333 85.333zM298.667 170.667h85.333v256h-85.333v-256zM469.333 170.667h85.333v341.333h-85.333v-341.333zM640 170.667h85.333v170.667h-85.333v-170.667z"
        />
      </SvgIcon>
    );
  })
);

export const FileChart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554.667 640h234.667l-234.667 234.667v-234.667zM256 938.667h341.333l256-256v-512c0-47.128-38.205-85.333-85.333-85.333v0h-512c-47.36 0-85.333 38.4-85.333 85.333v682.667c0 47.36 37.973 85.333 85.333 85.333zM298.667 170.667h85.333v256h-85.333v-256zM469.333 170.667h85.333v341.333h-85.333v-341.333zM640 170.667h85.333v170.667h-85.333v-170.667z"
        />
      </SvgIcon>
    );
  })
);
