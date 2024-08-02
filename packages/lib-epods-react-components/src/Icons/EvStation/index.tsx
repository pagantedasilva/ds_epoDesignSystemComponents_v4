import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EvStation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 256l170 298h-86v214l-170-320h86v-192zM768 598c24 0 42 18 42 42s-18 42-42 42-42-18-42-42 18-42 42-42zM844 716c20-20 30-46 30-76v-406c0-58-48-106-106-106s-106 48-106 106v214h-64v-320h-428v682c0 46 40 86 86 86h256c46 0 86-40 86-86v-298h42c46 0 86-40 86-86v-192c0-24 18-42 42-42s42 18 42 42v308c-14-6-26-8-42-8-58 0-106 48-106 106 0 46 28 84 68 100l-90 90 46 44z"
        />
      </SvgIcon>
    );
  })
);

export const EvStation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EvStation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 256l170 298h-86v214l-170-320h86v-192zM768 598c24 0 42 18 42 42s-18 42-42 42-42-18-42-42 18-42 42-42zM844 716c20-20 30-46 30-76v-406c0-58-48-106-106-106s-106 48-106 106v214h-64v-320h-428v682c0 46 40 86 86 86h256c46 0 86-40 86-86v-298h42c46 0 86-40 86-86v-192c0-24 18-42 42-42s42 18 42 42v308c-14-6-26-8-42-8-58 0-106 48-106 106 0 46 28 84 68 100l-90 90 46 44z"
        />
      </SvgIcon>
    );
  })
);
