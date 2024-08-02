import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatTextdirectionLToR'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 256l-170-170v128h-512v84h512v128zM384 598c-94 0-170 76-170 170s76 170 170 170h342v-84h-86v-470h-86v470h-84v-470h-86v214z"
        />
      </SvgIcon>
    );
  })
);

export const FormatTextdirectionLToR = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatTextdirectionLToR'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 256l-170-170v128h-512v84h512v128zM384 598c-94 0-170 76-170 170s76 170 170 170h342v-84h-86v-470h-86v470h-84v-470h-86v214z"
        />
      </SvgIcon>
    );
  })
);
