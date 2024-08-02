import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyPlus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M320 896c85.333 0 153.6-51.2 179.2-128h396.8v-128h-128v-128h-128v128h-140.8c-25.6-76.8-98.133-128-179.2-128-106.667 0-192 85.333-192 192s85.333 192 192 192zM320 768c-34.133 0-64-29.867-64-64s29.867-64 64-64 64 29.867 64 64-29.867 64-64 64zM341.333 298.667h128v128h85.333v-128h128v-85.333h-128v-128h-85.333v128h-128v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const KeyPlus = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyPlus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M320 896c85.333 0 153.6-51.2 179.2-128h396.8v-128h-128v-128h-128v128h-140.8c-25.6-76.8-98.133-128-179.2-128-106.667 0-192 85.333-192 192s85.333 192 192 192zM320 768c-34.133 0-64-29.867-64-64s29.867-64 64-64 64 29.867 64 64-29.867 64-64 64zM341.333 298.667h128v128h85.333v-128h128v-85.333h-128v-128h-85.333v128h-128v85.333z"
        />
      </SvgIcon>
    );
  })
);
