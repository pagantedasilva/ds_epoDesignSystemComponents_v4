import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Add'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 470h-256v-256h-84v256h-256v84h256v256h84v-256h256v-84z"
        />
      </SvgIcon>
    );
  })
);

export const Add = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Add'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 470h-256v-256h-84v256h-256v84h256v256h84v-256h256v-84z"
        />
      </SvgIcon>
    );
  })
);
