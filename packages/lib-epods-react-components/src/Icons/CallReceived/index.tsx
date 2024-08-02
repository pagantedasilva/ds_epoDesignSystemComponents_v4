import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallReceived'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 794l-496-496h282v-84h-426v426h84v-282l496 496z"
        />
      </SvgIcon>
    );
  })
);

export const CallReceived = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallReceived'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 794l-496-496h282v-84h-426v426h84v-282l496 496z"
        />
      </SvgIcon>
    );
  })
);
