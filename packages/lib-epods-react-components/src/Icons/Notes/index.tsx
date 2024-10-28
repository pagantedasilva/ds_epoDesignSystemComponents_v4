import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Notes'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 874.667l-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64v-853.333l64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64v853.333l-64-64zM597.333 298.667h-341.333v85.333h341.333v-85.333zM768 469.333h-512v85.333h512v-85.333zM768 640h-512v85.333h512v-85.333z"
        />
      </SvgIcon>
    );
  })
);

export const Notes = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Notes'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 874.667l-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64v-853.333l64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64v853.333l-64-64zM597.333 298.667h-341.333v85.333h341.333v-85.333zM768 469.333h-512v85.333h512v-85.333zM768 640h-512v85.333h512v-85.333z"
        />
      </SvgIcon>
    );
  })
);
