import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Flare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 42v256h84v-256h-84zM240 300l92 92 60-60-92-92zM632 332l60 60 92-92-60-60zM512 640c70 0 128-58 128-128s-58-128-128-128-128 58-128 128 58 128 128 128zM726 554h256v-84h-256v84zM784 724l-92-92-60 60 92 92zM554 982v-256h-84v256h84zM392 692l-60-60-92 92 60 60zM298 554v-84h-256v84h256z"
        />
      </SvgIcon>
    );
  })
);

export const Flare = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Flare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 42v256h84v-256h-84zM240 300l92 92 60-60-92-92zM632 332l60 60 92-92-60-60zM512 640c70 0 128-58 128-128s-58-128-128-128-128 58-128 128 58 128 128 128zM726 554h256v-84h-256v84zM784 724l-92-92-60 60 92 92zM554 982v-256h-84v256h84zM392 692l-60-60-92 92 60 60zM298 554v-84h-256v84h256z"
        />
      </SvgIcon>
    );
  })
);
