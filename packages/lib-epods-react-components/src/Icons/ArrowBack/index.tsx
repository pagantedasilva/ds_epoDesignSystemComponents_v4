import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowBack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 554v-84h-520l238-240-60-60-342 342 342 342 60-60-238-240h520z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowBack = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowBack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 554v-84h-520l238-240-60-60-342 342 342 342 60-60-238-240h520z"
        />
      </SvgIcon>
    );
  })
);
