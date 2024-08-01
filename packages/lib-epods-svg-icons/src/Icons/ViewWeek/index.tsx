import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewWeek'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 810c24 0 44-18 44-42v-512c0-24-20-42-44-42h-128c-24 0-42 18-42 42v512c0 24 18 42 42 42h128zM854 810c24 0 42-18 42-42v-512c0-24-18-42-42-42h-128c-24 0-44 18-44 42v512c0 24 20 42 44 42h128zM256 810c24 0 42-18 42-42v-512c0-24-18-42-42-42h-128c-24 0-42 18-42 42v512c0 24 18 42 42 42h128z"
        />
      </SvgIcon>
    );
  })
);

export const ViewWeek = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewWeek'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 810c24 0 44-18 44-42v-512c0-24-20-42-44-42h-128c-24 0-42 18-42 42v512c0 24 18 42 42 42h128zM854 810c24 0 42-18 42-42v-512c0-24-18-42-42-42h-128c-24 0-44 18-44 42v512c0 24 20 42 44 42h128zM256 810c24 0 42-18 42-42v-512c0-24-18-42-42-42h-128c-24 0-42 18-42 42v512c0 24 18 42 42 42h128z"
        />
      </SvgIcon>
    );
  })
);
