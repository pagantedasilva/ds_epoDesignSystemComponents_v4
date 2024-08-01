import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CheckboxMultipleMarkedOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 341.333v256h85.333v-256c0-47.128-38.205-85.333-85.333-85.333v0h-512c-47.128 0-85.333 38.205-85.333 85.333v0 512c0 47.128 38.205 85.333 85.333 85.333v0h341.333v-85.333h-341.333v-512h512zM465.493 721.92l131.84-131.84 281.173 281.173 60.16-60.587-341.333-341.333-192 192 60.16 60.587zM682.667 170.667v-85.333h-512c-47.128 0-85.333 38.205-85.333 85.333v0 554.667h85.333v-554.667h512z"
        />
      </SvgIcon>
    );
  })
);

export const CheckboxMultipleMarkedOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CheckboxMultipleMarkedOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 341.333v256h85.333v-256c0-47.128-38.205-85.333-85.333-85.333v0h-512c-47.128 0-85.333 38.205-85.333 85.333v0 512c0 47.128 38.205 85.333 85.333 85.333v0h341.333v-85.333h-341.333v-512h512zM465.493 721.92l131.84-131.84 281.173 281.173 60.16-60.587-341.333-341.333-192 192 60.16 60.587zM682.667 170.667v-85.333h-512c-47.128 0-85.333 38.205-85.333 85.333v0 554.667h85.333v-554.667h512z"
        />
      </SvgIcon>
    );
  })
);
