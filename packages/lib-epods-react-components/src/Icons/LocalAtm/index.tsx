import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalAtm'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256v512h-684v-512h684zM854 854c48 0 84-38 84-86v-512c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h684zM470 298v44h-86v84h170v44h-128c-24 0-42 18-42 42v128c0 24 18 42 42 42h44v44h84v-44h86v-84h-170v-44h128c24 0 42-18 42-42v-128c0-24-18-42-42-42h-44v-44h-84z"
        />
      </SvgIcon>
    );
  })
);

export const LocalAtm = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalAtm'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256v512h-684v-512h684zM854 854c48 0 84-38 84-86v-512c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h684zM470 298v44h-86v84h170v44h-128c-24 0-42 18-42 42v128c0 24 18 42 42 42h44v44h84v-44h86v-84h-170v-44h128c24 0 42-18 42-42v-128c0-24-18-42-42-42h-44v-44h-84z"
        />
      </SvgIcon>
    );
  })
);
