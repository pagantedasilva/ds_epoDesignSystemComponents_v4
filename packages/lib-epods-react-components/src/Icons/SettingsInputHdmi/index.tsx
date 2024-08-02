import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsInputHdmi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 854v-128h84v84h44v-84h84v84h44v-84h84v128h-340zM768 726h42v-256l-128-256v-128h-340v128l-128 256v256h42v128c0 46 40 84 86 84h340c46 0 86-38 86-84v-128z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsInputHdmi = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsInputHdmi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 854v-128h84v84h44v-84h84v84h44v-84h84v128h-340zM768 726h42v-256l-128-256v-128h-340v128l-128 256v256h42v128c0 46 40 84 86 84h340c46 0 86-38 86-84v-128z"
        />
      </SvgIcon>
    );
  })
);
