import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LeakAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 128c0 166 132 298 298 298v-84c-118 0-214-96-214-214h-84zM768 128c0 70 58 128 128 128v-128h-128zM426 128c0 258 212 470 470 470v-86c-212 0-384-172-384-384h-86zM426 896c0-166-132-298-298-298v84c118 0 214 96 214 214h84zM598 896c0-258-210-470-470-470v86c212 0 384 172 384 384h86zM256 896c0-70-58-128-128-128v128h128z"
        />
      </SvgIcon>
    );
  })
);

export const LeakAdd = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LeakAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 128c0 166 132 298 298 298v-84c-118 0-214-96-214-214h-84zM768 128c0 70 58 128 128 128v-128h-128zM426 128c0 258 212 470 470 470v-86c-212 0-384-172-384-384h-86zM426 896c0-166-132-298-298-298v84c118 0 214 96 214 214h84zM598 896c0-258-210-470-470-470v86c212 0 384 172 384 384h86zM256 896c0-70-58-128-128-128v128h128z"
        />
      </SvgIcon>
    );
  })
);
