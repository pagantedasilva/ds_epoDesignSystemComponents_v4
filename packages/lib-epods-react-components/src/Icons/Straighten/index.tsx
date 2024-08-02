import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Straighten'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342v340h-86v-170h-84v170h-86v-170h-86v170h-84v-170h-86v170h-86v-170h-84v170h-86v-340h768zM896 768c46 0 86-40 86-86v-340c0-46-40-86-86-86h-768c-46 0-86 40-86 86v340c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const Straighten = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Straighten'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342v340h-86v-170h-84v170h-86v-170h-86v170h-84v-170h-86v170h-86v-170h-84v170h-86v-340h768zM896 768c46 0 86-40 86-86v-340c0-46-40-86-86-86h-768c-46 0-86 40-86 86v340c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
