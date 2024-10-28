import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowDownward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 512l-342-342-342 342 62 60 238-238v520h84v-520l240 238z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowDownward = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowDownward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 512l-342-342-342 342 62 60 238-238v520h84v-520l240 238z"
        />
      </SvgIcon>
    );
  })
);
