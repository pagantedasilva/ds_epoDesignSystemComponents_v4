import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MarkunreadMailbox'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 768c46 0 84-40 84-86v-512c0-46-38-84-84-84h-684c-46 0-84 38-84 84v512c0 46 38 86 84 86h86v256h342v-170h-256v-342h84v256h428z"
        />
      </SvgIcon>
    );
  })
);

export const MarkunreadMailbox = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MarkunreadMailbox'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 768c46 0 84-40 84-86v-512c0-46-38-84-84-84h-684c-46 0-84 38-84 84v512c0 46 38 86 84 86h86v256h342v-170h-256v-342h84v256h428z"
        />
      </SvgIcon>
    );
  })
);
