import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TimeToLeave'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 598h596l-64 192h-468zM746 384c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM278 384c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM808 810l88-256v-340c0-24-18-44-42-44h-44c-24 0-42 20-42 44v42h-512v-42c0-24-18-44-42-44h-44c-24 0-42 20-42 44v340l88 256c8 26 34 44 62 44h468c28 0 54-18 62-44z"
        />
      </SvgIcon>
    );
  })
);

export const TimeToLeave = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TimeToLeave'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 598h596l-64 192h-468zM746 384c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM278 384c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM808 810l88-256v-340c0-24-18-44-42-44h-44c-24 0-42 20-42 44v42h-512v-42c0-24-18-44-42-44h-44c-24 0-42 20-42 44v340l88 256c8 26 34 44 62 44h468c28 0 54-18 62-44z"
        />
      </SvgIcon>
    );
  })
);
