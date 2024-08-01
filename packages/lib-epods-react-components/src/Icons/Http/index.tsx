import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Http'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M918 534v42h-86v-42h86zM918 640c34 0 64-30 64-64v-42c0-34-30-64-64-64h-86v-86h-64v256h150zM534 576v64h192v-64h-64v-192h-64v192h-64zM298 576v64h192v-64h-64v-192h-64v192h-64zM192 554v86h64v-256h-64v106h-86v-106h-64v256h64v-86h86z"
        />
      </SvgIcon>
    );
  })
);

export const Http = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Http'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M918 534v42h-86v-42h86zM918 640c34 0 64-30 64-64v-42c0-34-30-64-64-64h-86v-86h-64v256h150zM534 576v64h192v-64h-64v-192h-64v192h-64zM298 576v64h192v-64h-64v-192h-64v192h-64zM192 554v86h64v-256h-64v106h-86v-106h-64v256h64v-86h86z"
        />
      </SvgIcon>
    );
  })
);
