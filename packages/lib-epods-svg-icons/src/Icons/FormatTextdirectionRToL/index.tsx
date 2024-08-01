import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatTextdirectionRToL'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 298h512v-84h-512v-128l-172 170 172 170v-128zM426 598c-94 0-170 76-170 170s76 170 170 170h342v-84h-86v-470h-84v470h-86v-470h-86v214z"
        />
      </SvgIcon>
    );
  })
);

export const FormatTextdirectionRToL = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatTextdirectionRToL'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 298h512v-84h-512v-128l-172 170 172 170v-128zM426 598c-94 0-170 76-170 170s76 170 170 170h342v-84h-86v-470h-84v470h-86v-470h-86v214z"
        />
      </SvgIcon>
    );
  })
);
